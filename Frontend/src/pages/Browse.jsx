import { useState } from "react";

import MovieGrid from "../components/MovieGrid";
import MovieDetail from "../components/MovieDetail";
import AddMovieForm from "../components/AddMovieForm";
import AIRecommendation from "../components/AIRecommendation";

function Browse({
  watchlist,
  setWatchlist,
  movies,
  addMovie,
  deleteMovie,
}) {

  const [selectedMovie, setSelectedMovie] = useState(null);

  const [search, setSearch] = useState("");

  const totalMovies = movies.length;

  const averageRating = movies.length
    ? (
        movies.reduce((sum, movie) => sum + Number(movie.rating), 0) /
        movies.length
      ).toFixed(1)
    : "0";

  const handleDelete = async (id) => {
    try {
      await deleteMovie(id);

      if (selectedMovie?.id === id) {
        setSelectedMovie(null);
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to delete movie. Make sure you are logged in."
      );
    }
  };

  const addToWatchlist = (movie) => {

    const exists = watchlist.find(m => m.id === movie.id);

    if (!exists) {

      setWatchlist([...watchlist, movie]);

      alert(`${movie.title} added to Watchlist ❤️`);
    }
  };

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="container">

      <h1>
        🎬 Cute Movie Database 🎀
      </h1>

      <div className="stats">

        <div className="stat-card">
          🎬
          <h2>{totalMovies}</h2>
          <p>Total Movies</p>
        </div>

        <div className="stat-card">
          ⭐
          <h2>{averageRating}</h2>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          ❤️
          <h2>{watchlist.length}</h2>
          <p>Watchlist</p>
        </div>

      </div>

      <input
        className="search"
        type="text"
        placeholder="🔍 Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <AIRecommendation
        movies={movies}
        addToWatchlist={addToWatchlist}
      />

      <AddMovieForm addMovie={addMovie} />

      <MovieGrid
        movies={filteredMovies}
        setSelectedMovie={setSelectedMovie}
        addToWatchlist={addToWatchlist}
        deleteMovie={handleDelete}
      />

      <MovieDetail movie={selectedMovie} />

    </div>
  );
}

export default Browse;
