import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import Browse from "./pages/Browse";
import Watchlist from "./pages/Watchlist";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { getMovies } from "./api/movieApi";
import { logoutUser } from "./api/authApi";

import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [watchlist, setWatchlist] = useState([]);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    document.title = "Movie Database";
  }, []);

  useEffect(() => {
    async function loadMovies() {
      try {
        const response = await getMovies();
        setMovies(response.data);
      } catch (err) {
        setError((prev) => [...prev, err.message]);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovies();
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.error("Logout error:", err);
    }

    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="logo">
          🎀 Movie Database
        </Link>

        <div className="nav-links">
          <Link to="/">Browse</Link>

          <Link to="/watchlist">
            ❤️ Watchlist ({watchlist.length})
          </Link>

          {user ? (
            <div className="nav-user">
              <span className="nav-username">
                💖 Hi, {user.name}
              </span>

              <button
                className="nav-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-login">
                🔐 Login
              </Link>

              <Link to="/signup" className="nav-signup">
                🎀 Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {isLoading && (
        <p style={{ textAlign: "center" }}>
          Loading movies...
        </p>
      )}

      {error.length > 0 && (
        <div style={{ color: "red", textAlign: "center" }}>
          {error.map((err, index) => (
            <p key={index}>{err}</p>
          ))}
        </div>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <Browse
              watchlist={watchlist}
              setWatchlist={setWatchlist}
              movies={movies}
            />
          }
        />

        <Route
          path="/login"
          element={<Login onLogin={handleLogin} />}
        />

        <Route
          path="/signup"
          element={<Signup onLogin={handleLogin} />}
        />

        <Route
          path="/watchlist"
          element={
            <Watchlist
              watchlist={watchlist}
              setWatchlist={setWatchlist}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}