require("dotenv").config();
const express = require("express");
const axios = require("axios");
const configViewEngine = require("./config/viewEngine");
const apiRoutes = require("./routes/api");
const connection = require("./config/database");
const cors = require("cors");
const path = require("path");

const Movie = require("./models/movie");
const User = require("./models/user"); // Đảm bảo bạn có User model
const Rating = require("./models/rating"); // Đảm bảo bạn có Rating model
const defaultMovies = require("./defaultMovies");

const app = express();
const port = process.env.PORT || 8888;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173", // Địa chỉ frontend ReactJS
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Static file serving
app.use("/routes", express.static(path.join(__dirname, "routes")));

// Template engine
configViewEngine(app);

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to the backend API!");
});

app.use("/v1/api/", apiRoutes);

// 👉 Seed movie data nếu chưa có
async function seedMovies() {
  const count = await Movie.countDocuments();
  if (count === 0) {
    await Movie.insertMany(defaultMovies);
    console.log("Seeded default movies!");
  } else {
    console.log("Movies already exist. Skipping seeding.");
  }
}

// 👉 Seed fake ratings data cho người dùng (mỗi người đánh giá 40 bộ phim)
// Cập nhật: Chỉ insert nếu schema ratings trống
async function seedRatings() {
  try {
    // Kiểm tra xem có dữ liệu ratings trong collection chưa
    const ratingCount = await Rating.countDocuments();

    if (ratingCount > 0) {
      console.log("Ratings already exist. Skipping seeding.");
      return; // Nếu đã có ratings, không insert thêm
    }

    const users = await User.find(); // Lấy tất cả người dùng
    const movies = await Movie.find(); // Lấy tất cả bộ phim

    // Đảm bảo rằng có đủ ít nhất 40 bộ phim và người dùng
    if (users.length < 1 || movies.length < 40) {
      console.log("Không đủ người dùng hoặc phim để tạo ratings.");
      return;
    }

    users.forEach(async (user) => {
      const randomMovies = getRandomItems(movies, 25); // Chọn ngẫu nhiên 40 bộ phim cho mỗi người

      randomMovies.forEach(async (movie) => {
        const ratingValue = Math.floor(Math.random() * 5) + 1; // Rating ngẫu nhiên từ 1 đến 5

        const rating = new Rating({
          userId: user._id,
          movieId: movie._id,
          rating: ratingValue,
        });

        await rating.save(); // Lưu rating vào database
        console.log(
          `Đã tạo rating cho phim "${movie.title}" từ người dùng "${user.name}"`
        );
      }); //
    });
    console.log("Đã tạo tất cả ratings giả cho người dùng.");
  } catch (error) {
    console.error("Lỗi khi tạo fake ratings:", error);
  }
}

// Hàm để chọn ngẫu nhiên n mục từ mảng
function getRandomItems(arr, n) {
  const shuffled = arr.slice(0); // Tạo bản sao của mảng
  let i = arr.length;
  const min = i - n;
  let temp, index;

  while (i-- > min) {
    index = Math.floor((i + 1) * Math.random());
    temp = shuffled[index];
    shuffled[index] = shuffled[i];
    shuffled[i] = temp;
  }

  return shuffled.slice(min);
}

// Kết nối với Flask API để lấy gợi ý phim
async function getRecommendationsFromFlask(userId, n) {
  try {
    const response = await axios.get(
      `http://localhost:5001/recommend/${userId}?n=${n}`
    );
    return response.data; // Trả về dữ liệu gợi ý phim từ Flask
  } catch (error) {
    console.error("Lỗi khi gọi Flask API:", error);
    throw new Error("Không thể lấy dữ liệu từ Flask API");
  }
}

// API để gọi gợi ý phim từ Flask
app.get("/api/recommendations/:userId", async (req, res) => {
  const { userId } = req.params;
  const n = req.query.n || 10; // Số lượng phim gợi ý mặc định là 10

  try {
    const recommendations = await getRecommendationsFromFlask(userId, n);
    res.json(recommendations); // Trả về kết quả cho frontend
  } catch (error) {
    res.status(500).json({ error: "Không thể lấy gợi ý phim" });
  }
});
// Route để lấy danh sách các bộ phim đã đánh giá của người dùng
app.get("/api/user/:userId/rated-movies", async (req, res) => {
  const { userId } = req.params;

  try {
    // Lấy tất cả các bộ phim người dùng đã đánh giá từ MongoDB
    const ratings = await Rating.find({ userId: userId }).populate("movieId"); // Populating movieId để lấy thông tin phim

    if (!ratings || ratings.length === 0) {
      return res.status(404).json({ message: "No rated movies found." });
    }

    // Trả về danh sách các bộ phim đã đánh giá
    const ratedMovies = ratings.map((rating) => rating.movieId);
    res.json(ratedMovies);
  } catch (error) {
    console.error("Error fetching rated movies:", error);
    res.status(500).json({ error: "Error fetching rated movies" });
  }
});

// API để lấy thông tin chi tiết của phim
app.get("/api/movie/:movieId", async (req, res) => {
  const { movieId } = req.params; // Lấy movieId từ params

  try {
    // Tìm bộ phim trong database theo movieId
    const movie = await Movie.findById(movieId);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }

    // Trả về thông tin chi tiết của bộ phim
    return res.json(movie);
  } catch (error) {
    console.error("Error fetching movie details:", error);
    res.status(500).json({ error: "Error fetching movie details" });
  }
});

// Route để thêm hoặc cập nhật rating của người dùng cho bộ phim
app.post("/api/rating/:movieId", async (req, res) => {
  const { userId } = req.body; // Nhận userId từ body
  const { movieId } = req.params; // Nhận movieId từ params
  const { rating } = req.body; // Nhận rating từ body

  try {
    // Kiểm tra xem người dùng đã đánh giá bộ phim này chưa
    const existingRating = await Rating.findOne({
      userId: userId,
      movieId: movieId,
    });

    if (existingRating) {
      // Nếu đã có rating, cập nhật rating mới
      existingRating.rating = rating;
      await existingRating.save();
      return res.json({ message: "Rating updated successfully!" });
    }

    // Nếu chưa có rating, tạo rating mới
    const newRating = new Rating({
      userId: userId,
      movieId: movieId,
      rating: rating,
    });

    await newRating.save();
    return res.json({ message: "Rating added successfully!" });
  } catch (error) {
    console.error("Error adding/updating rating:", error);
    res.status(500).json({ error: "Error adding/updating rating" });
  }
});

// Route để lấy rating của người dùng cho bộ phim
app.get("/api/rating/:movieId", async (req, res) => {
  const { movieId } = req.params; // Lấy movieId từ URL
  const { userId } = req.query; // Lấy userId từ query string

  if (!userId) {
    return res.status(400).json({ error: "UserId is required." });
  }

  try {
    const rating = await Rating.findOne({ userId: userId, movieId: movieId });
    if (!rating) {
      return res.status(404).json({ message: "Rating not found." });
    }

    return res.json({ rating: rating.rating });
  } catch (error) {
    console.error("Error fetching rating:", error);
    res.status(500).json({ error: "Error fetching rating" });
  }
});

// Connect DB và start server
(async () => {
  try {
    await connection();
    await seedMovies(); // Seeding default movies
    await seedRatings(); // Seeding ratings for users

    app.listen(port, () => {
      console.log(`Backend Nodejs App listening on port ${port}`);
    });
  } catch (error) {
    console.log("Error connect to DB: ", error);
  }
})();
