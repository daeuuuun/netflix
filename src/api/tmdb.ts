import { Movie, MovieDetail, TvDetail, Video } from "../components/types";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

// TMDB 공통 응답 구조
interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

// 공용 fetch 함수 (제네릭)
async function fetchFromTMDB<T>(endpoint: string): Promise<T[]> {
  const res = await fetch(
    `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=ko-KR`
  );
  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status}`);
  }
  const data: TMDBResponse<T> = await res.json();
  return data.results;
}

// 트렌딩 (영화+TV)
export async function fetchTrending(): Promise<Movie[]> {
  return fetchFromTMDB<Movie>("/trending/all/week");
}

// 인기 영화
export async function fetchTopRated(): Promise<Movie[]> {
  return fetchFromTMDB<Movie>("/movie/top_rated");
}

// 예고편(영상) 가져오기
export async function fetchVideos(
  id: number,
  type: "movie" | "tv" = "movie"
): Promise<string | null> {
  const videos = await fetchFromTMDB<Video>(`/${type}/${id}/videos`);
  const trailer = videos.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
  );
  return trailer ? trailer.key : null;
}

// 영화 상세정보
export async function fetchMovieDetail(id: number): Promise<MovieDetail> {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ko-KR`);
  if (!res.ok) {
    throw new Error("TMDB API error");
  }
  return res.json();
}

// TV 상세정보
export async function fetchTvDetail(id: number): Promise<TvDetail> {
  const res = await fetch(`${BASE_URL}/tv/${id}?api_key=${API_KEY}&language=ko-KR`);
  if (!res.ok) {
    throw new Error("TMDB API error");
  }
  return res.json();
}