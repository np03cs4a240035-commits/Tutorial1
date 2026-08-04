import api from "./movieApi";

export function getAIRecommendations(prompt) {
  return api.post("/ai/recommend", { prompt });
}
