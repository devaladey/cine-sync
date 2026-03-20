export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  genre: string[];
  director: string;
  cast: string[];
  description: string;
  image: string;
  backdrop: string;
  duration: number;
  releaseDate: string;
  watchlistStatus: 'watching' | 'watched' | 'want-to-watch' | null;
  videoUrl: string;
}

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Blade Runner 2049',
    year: 2017,
    rating: 8.0,
    genre: ['Sci-Fi', 'Thriller'],
    director: 'Denis Villeneuve',
    cast: ['Ryan Gosling', 'Harrison Ford', 'Ana de Armas'],
    description:
      'A visually stunning neo-noir about a replicant hunter searching for his identity in a dystopian future. A masterpiece of modern science fiction cinema with breathtaking cinematography and a haunting score.',
    image: 'https://images.unsplash.com/photo-1533613220915-121e1e7dc9e3?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1533613220915-121e1e7dc9e3?w=1200&h=400&fit=crop',
    duration: 164,
    releaseDate: '2017-10-06',
    watchlistStatus: 'want-to-watch',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    title: 'The Shawshank Redemption',
    year: 1994,
    rating: 9.3,
    genre: ['Drama'],
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman'],
    description:
      'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. Widely considered one of the greatest films ever made.',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&h=400&fit=crop',
    duration: 142,
    releaseDate: '1994-09-23',
    watchlistStatus: 'watched',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '3',
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: ['Sci-Fi', 'Action', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Ellen Page', 'Joseph Gordon-Levitt'],
    description:
      'A skilled thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.',
    image: 'https://images.unsplash.com/photo-1505686994827-b199d16f3b0d?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1505686994827-b199d16f3b0d?w=1200&h=400&fit=crop',
    duration: 148,
    releaseDate: '2010-07-16',
    watchlistStatus: 'watching',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '4',
    title: 'The Dark Knight',
    year: 2008,
    rating: 9.0,
    genre: ['Action', 'Crime', 'Drama'],
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    description:
      'When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on Gotham. Batman must accept one of the greatest psychological tests.',
    image: 'https://images.unsplash.com/photo-1545123564-0f148c3f4e69?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1545123564-0f148c3f4e69?w=1200&h=400&fit=crop',
    duration: 152,
    releaseDate: '2008-07-18',
    watchlistStatus: 'watched',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '5',
    title: 'Interstellar',
    year: 2014,
    rating: 8.6,
    genre: ['Sci-Fi', 'Drama', 'Adventure'],
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    description:
      'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. An epic journey through space and time.',
    image: 'https://images.unsplash.com/photo-1536440936-01e5b72c7f65?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1536440936-01e5b72c7f65?w=1200&h=400&fit=crop',
    duration: 169,
    releaseDate: '2014-11-07',
    watchlistStatus: null,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '6',
    title: 'Pulp Fiction',
    year: 1994,
    rating: 8.9,
    genre: ['Crime', 'Drama'],
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
    description:
      'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption. A revolutionary film that defined a generation.',
    image: 'https://images.unsplash.com/photo-1460060396696-f20b2eafc5a5?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1460060396696-f20b2eafc5a5?w=1200&h=400&fit=crop',
    duration: 154,
    releaseDate: '1994-10-14',
    watchlistStatus: null,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '7',
    title: 'The Matrix',
    year: 1999,
    rating: 8.7,
    genre: ['Sci-Fi', 'Action'],
    director: 'Lana Wachowski, Lilly Wachowski',
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
    description:
      'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    image: 'https://images.unsplash.com/photo-1517604775085-6e4f8ba0c4dc?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1517604775085-6e4f8ba0c4dc?w=1200&h=400&fit=crop',
    duration: 136,
    releaseDate: '1999-03-31',
    watchlistStatus: 'watched',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '8',
    title: 'Parasite',
    year: 2019,
    rating: 8.5,
    genre: ['Drama', 'Thriller'],
    director: 'Bong Joon-ho',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'],
    description:
      'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan. A masterpiece of modern cinema.',
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1200&h=400&fit=crop',
    duration: 132,
    releaseDate: '2019-05-30',
    watchlistStatus: null,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '9',
    title: 'Oppenheimer',
    year: 2023,
    rating: 8.3,
    genre: ['Drama', 'History', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Robert Downey Jr.'],
    description:
      'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.',
    image: 'https://images.unsplash.com/photo-1557804506-669714d2e9d8?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1557804506-669714d2e9d8?w=1200&h=400&fit=crop',
    duration: 180,
    releaseDate: '2023-07-21',
    watchlistStatus: 'want-to-watch',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '10',
    title: 'Dune',
    year: 2021,
    rating: 8.0,
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Zendaya', 'Oscar Isaac'],
    description:
      'Paul Atreides, a brilliant young man, arrives at the dangerous planet Arrakis to ensure the future of his family and people. An epic adaptation of the legendary novel.',
    image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=400&h=600&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=1200&h=400&fit=crop',
    duration: 156,
    releaseDate: '2021-09-03',
    watchlistStatus: null,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
];

export const genres = ['All', 'Action', 'Drama', 'Sci-Fi', 'Thriller', 'Crime', 'Adventure', 'History'];

export const categories = [
  { id: 'trending', title: 'Trending Now', description: 'What everyone is watching' },
  { id: 'classics', title: 'Timeless Classics', description: 'All-time masterpieces' },
  { id: 'recent', title: 'Recently Added', description: 'Fresh arrivals' },
];
