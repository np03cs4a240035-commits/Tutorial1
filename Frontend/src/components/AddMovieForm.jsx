import { useState } from "react";

const GENRES = [
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Romance",
  "Sci-Fi",
  "Animation",
  "Fantasy",
  "Thriller",
  "Documentary",
];

function AddMovieForm({ addMovie }) {
  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    year: "",
    director: "",
    rating: "",
    synopsis: ""
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setMovie({
      ...movie,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Check if all fields are filled
    if (
      !movie.title ||
      !movie.genre ||
      !movie.year ||
      !movie.director ||
      !movie.rating
    ) {
      alert("Please fill all required fields!");
      return;
    }

    setIsSubmitting(true);

    try {
      // Add new movie to the backend
      await addMovie({
        title: movie.title,
        genre: movie.genre,
        year: Number(movie.year),
        director: movie.director,
        rating: Number(movie.rating),
        synopsis: movie.synopsis,
        cast: "Not Available",
        image: `https://picsum.photos/300/400?random=${Date.now()}`
      });

      // Clear form
      setMovie({
        title: "",
        genre: "",
        year: "",
        director: "",
        rating: "",
        synopsis: ""
      });

      alert("✅ Movie added successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.errors?.[0]?.msg ||
          "Failed to add movie. Make sure you are logged in."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>➕ Add New Movie</h2>

      {error && <div className="form-error">❌ {error}</div>}

      <div className="form-row">
        <input
          type="text"
          name="title"
          placeholder="Movie Title"
          value={movie.title}
          onChange={handleChange}
        />

        <select
          name="genre"
          value={movie.genre}
          onChange={handleChange}
        >
          <option value="">Select Genre</option>

          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <input
          type="number"
          name="year"
          placeholder="Year"
          value={movie.year}
          onChange={handleChange}
        />

        <input
          type="text"
          name="director"
          placeholder="Director"
          value={movie.director}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <input
          type="number"
          name="rating"
          placeholder="Rating (0-10)"
          min="0"
          max="10"
          step="0.1"
          value={movie.rating}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <textarea
          name="synopsis"
          placeholder="Movie Synopsis"
          rows="4"
          value={movie.synopsis}
          onChange={handleChange}
        />
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add Movie"}
      </button>
    </form>
  );
}

export default AddMovieForm;
