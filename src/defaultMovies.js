const defaultMovies = [
  {
    title: "Toy Story (1995)",
    genres: ["Animation", "Adventure", "Comedy"],
    image: "Toy Story (1995).jpg",
  },
  {
    title: "Jumanji (1995)",
    genres: ["Action", "Adventure", "Family"],
    image: "Jumanji (1995).jpg",
  },
  {
    title: "Grumpier Old Men (1995)",
    genres: ["Comedy", "Romance"],
    image: "Grumpier Old Men (1995).jpg",
  },
  {
    title: "Waiting to Exhale (1995)",
    genres: ["Comedy", "Drama", "Romance"],
    image: "Waiting to Exhale (1995).jpg",
  },
  {
    title: "Father of the Bride Part II (1995)",
    genres: ["Comedy", "Family", "Romance"],
    image: "Father of the Bride Part II (1995).jpg",
  },
  {
    title: "Heat (1995)",
    genres: ["Action", "Crime", "Drama"],
    image: "Heat (1995).jpg",
  },
  {
    title: "Sabrina (1995)",
    genres: ["Comedy", "Drama"],
    image: "Sabrina (1995).jpg",
  },
  {
    title: "Sudden Death (1995)",
    genres: ["Action", "Crime", "Thriller"],
    image: "Sudden Death (1995).jpg",
  },
  {
    title: "GoldenEye (1995)",
    genres: ["Action", "Adventure", "Thriller"],
    image: "GoldenEye (1995).jpg",
  },
  {
    title: "The American President (1995)",
    genres: ["Comedy", "Drama", "Romance"],
    image: "The American President (1995).jpg",
  },
  {
    title: "Dracula: Dead and Loving It (1995)",
    genres: ["Comedy", "Fantasy", "Horror"],
    image: "Dracula_ Dead and Loving It (1995).jpg",
  },
  {
    title: "Balto (1995)",
    genres: ["Animation", "Adventure", "Drama"],
    image: "Balto (1995).jpg",
  },
  {
    title: "Nixon (1995)",
    genres: ["Biography", "Drama", "History"],
    image: "Nixon (1995).jpg",
  },
  {
    title: "Cutthroat Island (1995)",
    genres: ["Action", "Adventure", "Comedy"],
    image: "Cutthroat Island (1995).jpg",
  },
  {
    title: "Casino (1995)",
    genres: ["Crime", "Drama"],
    image: "Casino (1995).jpg",
  },
  {
    title: "Sense and Sensibility (1995)",
    genres: ["Drama", "Romance"],
    image: "Sense and Sensibility (1995).jpg",
  },
  {
    title: "Four Rooms (1995)",
    genres: ["Comedy"],
    image: "Four Rooms (1995).jpg",
  },
  {
    title: "Ace Ventura: When Nature Calls (1995)",
    genres: ["Adventure", "Comedy", "Crime"],
    image: "Ace Ventura_ When Nature Calls (1995).jpg",
  },
  {
    title: "Money Train (1995)",
    genres: ["Action", "Comedy", "Crime"],
    image: "Money Train (1995).jpg",
  },
  {
    title: "Get Shorty (1995)",
    genres: ["Comedy", "Crime", "Thriller"],
    image: "Get Shorty (1995).jpg",
  },
  {
    title: "Copycat (1995)",
    genres: ["Crime", "Drama", "Mystery"],
    image: "Copycat (1995).jpg",
  },
  {
    title: "Assassins (1995)",
    genres: ["Action", "Crime", "Thriller"],
    image: "Assassins (1995).jpg",
  },
  {
    title: "Powder (1995)",
    genres: ["Drama", "Fantasy", "Mystery"],
    image: "Powder (1995).jpg",
  },
  {
    title: "Leaving Las Vegas (1995)",
    genres: ["Drama", "Romance"],
    image: "Leaving Las Vegas (1995).jpg",
  },
  {
    title: "Othello (1995)",
    genres: ["Drama", "Romance"],
    image: "Othello (1995).jpg",
  },
  {
    title: "Now and Then (1995)",
    genres: ["Comedy", "Drama", "Romance"],
    image: "Now and Then (1995).jpg",
  },
  {
    title: "Persuasion (1995)",
    genres: ["Drama"],
    image: "Persuasion.jpg",
  },
  {
    title: "The City of Lost Children (1995)",
    genres: ["Fantasy", "Sci-Fi"],
    image: "The City of Lost Children (1995).jpg",
  },
  {
    title: "Yao a yao, yao dao wai po qiao (1995)",
    genres: ["Crime", "Drama", "Romance"],
    image: "Yao a yao, yao dao wai po qiao (1995).jpg",
  },
  {
    title: "Dangerous Minds (1995)",
    genres: ["Biography", "Drama"],
    image: "Dangerous Minds (1995).jpg",
  },
  {
    title: "Twelve Monkeys (1995)",
    genres: ["Mystery", "Sci-Fi", "Thriller"],
    image: "Twelve Monkeys (1995).jpg",
  },
  {
    title: "Wings of Courage (1995)",
    genres: ["Adventure", "Romance"],
    image: "Wings of Courage (1995).jpg",
  },
  {
    title: "Babe (1995)",
    genres: ["Comedy", "Drama", "Family"],
    image: "Babe (1995).jpg",
  },
  {
    title: "Carrington (1995)",
    genres: ["Biography", "Drama", "Romance"],
    image: "Carrington (1995).jpg",
  },
  {
    title: "Dead Man Walking (1995)",
    genres: ["Crime", "Drama"],
    image: "Dead Man Walking (1995).jpg",
  },
  {
    title: "Across the Sea of Time (1995)",
    genres: ["Adventure", "Drama", "Family"],
    image: "Across the Sea of Time (1995).jpg",
  },
  {
    title: "It Takes Two (1995)",
    genres: ["Comedy", "Family", "Romance"],
    image: "It Takes Two (1995).jpg",
  },
  {
    title: "Clueless (1995)",
    genres: ["Comedy", "Romance"],
    image: "Clueless (1995).jpg",
  },
  {
    title: "Cry, the Beloved Country (1995)",
    genres: ["Drama", "Thriller"],
    image: "Cry, the Beloved Country (1995).jpg",
  },
  {
    title: "Richard III (1995)",
    genres: ["Drama", "War"],
    image: "Richard III (1995).jpg",
  },
  {
    title: "Dead Presidents (1995)",
    genres: ["Action", "Crime", "Drama"],
    image: "Dead Presidents (1995).jpg",
  },
  {
    title: "Restoration (1995)",
    genres: ["Biography", "Drama", "History"],
    image: "Restoration (1995).jpg",
  },
  {
    title: "Mortal Kombat (1995)",
    genres: ["Action", "Adventure", "Fantasy"],
    image: "Mortal Kombat (1995).jpg",
  },
  {
    title: "To Die For (1995)",
    genres: ["Comedy", "Crime", "Drama"],
    image: "To Die For (1995).jpg",
  },
  {
    title: "How to Make an American Quilt (1995)",
    genres: ["Comedy", "Drama", "Romance"],
    image: "How to Make an American Quilt (1995).jpg",
  },
  {
    title: "Se7en (1995)",
    genres: ["Crime", "Drama", "Mystery"],
    image: "Se7en (1995).jpg",
  },
  {
    title: "Pocahontas (1995)",
    genres: ["Animation", "Adventure", "Drama"],
    image: "Pocahontas (1995).jpg",
  },
  {
    title: "When Night Is Falling (1995)",
    genres: ["Drama", "Romance"],
    image: "When Night Is Falling (1995).jpg",
  },
  {
    title: "The Usual Suspects (1995)",
    genres: ["Crime", "Drama", "Mystery"],
    image: "The Usual Suspects (1995).jpg",
  },
  {
    title: "Mighty Aphrodite (1995)",
    genres: ["Comedy", "Fantasy", "Romance"],
    image: "Mighty Aphrodite (1995).jpg",
  },
];

module.exports = defaultMovies;
