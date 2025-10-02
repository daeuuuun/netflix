const TMDB_BASE_URL = "https://api.themoviedb.org/3"
const TMDB_API_KEY = process.env.REACT_APP_TMDB_API_KEY as string

// ✅ 대표작 (메인 배너용)
export async function getTrendingMovie() {
  const res = await fetch(`${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}`)
  if (!res.ok) throw new Error("Failed to fetch trending movie")
  const data = await res.json()
  return data.results[0] // 대표작 1개
}

// ✅ 카테고리별 영화
export async function getMoviesByCategory(category: string) {
  const res = await fetch(`${TMDB_BASE_URL}/movie/${category}?api_key=${TMDB_API_KEY}`)
  if (!res.ok) throw new Error("Failed to fetch movies")
  return res.json()
}

// ✅ 영화 상세
export async function getMovieDetail(movieId: number) {
  const res = await fetch(`${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&append_to_response=videos`)
  if (!res.ok) throw new Error("Failed to fetch movie detail")
  return res.json()
}
