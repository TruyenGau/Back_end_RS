const mongoose = require("mongoose");

const RatingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: true,
  },
  rating: { type: Number, min: 1, max: 5, required: true }, // Rating từ 1 đến 5
});

const Rating = mongoose.model("Rating", RatingSchema);

module.exports = Rating;
