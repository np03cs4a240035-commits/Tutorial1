import { useState } from "react";

import { getAIRecommendations } from "../api/aiApi";

const STORAGE_KEY = "ai-recommendations";

const GENRE_CHIPS = [
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Romance",
  "Sci-Fi",
  "Animation",
  "Fantasy",
  "Thriller",
];

const MOOD_CHIPS = [
  {
    label: "😄 Something funny",
    prompt: "I want something funny and lighthearted to cheer me up",
  },
  {
    label: "🥰 Romantic",
    prompt: "I'm in the mood for a romantic movie",
  },
  {
    label: "😱 Scary / Thrilling",
    prompt: "I want a scary or thrilling movie to watch in the dark",
  },
  {
    label: "🧘 Feel-good",
    prompt: "I want a feel-good movie to relax with",
  },
  {
    label: "🤧 Emotional drama",
    prompt: "I want a heartfelt, emotional drama",
  },
  {
    label: "⚡ Action-packed",
    prompt: "I want an exciting action-packed movie",
  },
];

function loadSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { prompt: "", recommendations: [] };

    const parsed = JSON.parse(saved);
    return {
      prompt: parsed.prompt || "",
      recommendations: parsed.recommendations || [],
    };
  } catch {
    return { prompt: "", recommendations: [] };
  }
}

function AIRecommendation({ movies, addToWatchlist }) {
  const [saved] = useState(loadSaved);
  const [prompt, setPrompt] = useState(saved.prompt);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [noMatches, setNoMatches] = useState(false);
  const [recommendations, setRecommendations] = useState(
    saved.recommendations
  );

  const buildPrompt = (userPrompt) => {
    const catalog = movies
      .slice(0, 150)
      .map(
        (movie, index) =>
          `${index + 1}. ${movie.title} (${movie.year}) - ${movie.genre}, Rating: ${movie.rating}`
      )
      .join("\n");

    return `User request: ${userPrompt}\n\nAvailable movies:\n${catalog}\n\nRecommend exactly 3 movies from the available movies listed above.`;
  };

  const parseResponse = (text) => {
    const cleaned = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("AI response did not contain valid JSON.");
    }

    const parsed = JSON.parse(cleaned.slice(start, end + 1));

    return Array.isArray(parsed.recommendations)
      ? parsed.recommendations
      : [];
  };

  const runRecommendation = async (query) => {
    if (!query.trim()) return;

    setError("");
    setRecommendations([]);
    setNoMatches(false);
    setIsLoading(true);

    try {
      const { data } = await getAIRecommendations(buildPrompt(query));
      const results = parseResponse(data.data);

      setRecommendations(results);
      setNoMatches(results.length === 0);

      if (results.length > 0) {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ prompt: query, recommendations: results })
        );
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again.";
      setError(`❌ ${message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runRecommendation(prompt);
  };

  const handleChip = (chipPrompt) => {
    setPrompt(chipPrompt);
    runRecommendation(chipPrompt);
  };

  const handleClear = () => {
    setRecommendations([]);
    setNoMatches(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  const findMovie = (rec) =>
    movies.find(
      (movie) =>
        movie.title.toLowerCase() === (rec.title || "").toLowerCase()
    );

  return (
    <section className="ai-section">
      <h2>✨ AI Movie Recommendation</h2>

      <p className="ai-subtitle">
        Tell CineVault AI what you feel like watching and get 3
        hand-picked picks from our catalog.
      </p>

      <form className="ai-form" onSubmit={handleSubmit}>
        <input
          className="ai-input"
          type="text"
          placeholder="e.g. Something funny for a rainy day..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading}
        />

        <button
          className="ai-submit"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "🎬 Thinking..." : "✨ Get Recommendations"}
        </button>
      </form>

      <div className="ai-chips">
        <div className="ai-chip-group">
          <span className="ai-chip-label">🎞️ Genre</span>

          {GENRE_CHIPS.map((genre) => (
            <button
              key={genre}
              className="ai-chip"
              onClick={() =>
                handleChip(`I'm in the mood for ${genre} movies`)
              }
              disabled={isLoading}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="ai-chip-group">
          <span className="ai-chip-label">💭 Mood</span>

          {MOOD_CHIPS.map((chip) => (
            <button
              key={chip.label}
              className="ai-chip"
              onClick={() => handleChip(chip.prompt)}
              disabled={isLoading}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {movies.length > 0 && (
          <div className="ai-chip-group">
            <span className="ai-chip-label">💖 Favorite movie</span>

            {movies.slice(0, 8).map((movie) => (
              <button
                key={movie._id || movie.id || movie.title}
                className="ai-chip"
                onClick={() =>
                  handleChip(
                    `I loved ${movie.title}. Recommend something similar.`
                  )
                }
                disabled={isLoading}
              >
                {movie.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {error && <div className="ai-error">{error}</div>}

      {noMatches && !isLoading && (
        <div className="ai-empty">
          <p>😔 No movies matched your request.</p>

          <button
            className="ai-submit"
            onClick={() =>
              runRecommendation(
                prompt.trim() || "recommend the highest rated movies"
              )
            }
          >
            🔁 Try again
          </button>
        </div>
      )}

      {recommendations.length > 0 && (
        <>
          <div className="ai-results-header">
            <p className="ai-results-title">
              🍿 CineVault AI picked these for you
            </p>

            <button className="ai-clear" onClick={handleClear}>
              ✕ Clear
            </button>
          </div>

          <div className="ai-results">
            {recommendations.map((rec, index) => {
              const match = findMovie(rec);

              const posterUrl =
                match?.image ||
                `https://placehold.co/300x400/FFE2E2/7A5C8D?text=${encodeURIComponent(
                  rec.title || "Movie"
                )}`;

              return (
                <div key={index} className="ai-card">
                  <img src={posterUrl} alt={rec.title} />

                  <h3>{rec.title}</h3>

                  <p className="ai-meta">
                    {rec.genre}
                    {rec.year ? ` • ${rec.year}` : ""}
                  </p>

                  {rec.description && (
                    <p className="ai-desc">{rec.description}</p>
                  )}

                  {rec.reason && (
                    <p className="ai-reason">💡 {rec.reason}</p>
                  )}

                  {match && (
                    <button
                      className="ai-watchlist"
                      onClick={() =>
                        addToWatchlist({
                          ...match,
                          id: match._id || match.id,
                        })
                      }
                    >
                      ❤️ Add to Watchlist
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

export default AIRecommendation;
