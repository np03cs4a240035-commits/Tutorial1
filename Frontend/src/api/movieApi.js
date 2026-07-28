import axios from "axios";
const API_URL = import.meta.env.API_URL  || 'https://movie-database-5dt9.onrender.com'

const api = axios.create({
  baseURL: `${APIURL}/movies`,
  withCredentials: true,
});

export function getMovies() {
  return api.get("/movies");
}

export function addMovie(movie) {
  return api.post("/movies", movie);
}

export function updateMovie(movieId, movie) {
  return api.put(`/movies/${movieId}`, movie);
}

export function deleteMovie(movieId) {
  return api.delete(`/movies/${movieId}`);
}

export default api;