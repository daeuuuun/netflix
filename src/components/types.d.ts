export interface Movie {
  id: number;
  title?: string;
  name?: string; // TV show는 name 필드 사용
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
}

export interface Video {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;     // ✅ YouTube 영상 key
  name: string;
  site: string;    // YouTube, Vimeo 등
  type: string;    // Trailer, Teaser 등
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetail {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  runtime: number;
  vote_average: number;
  adult: boolean;
  poster_path: string | null;
  backdrop_path: string | null;
  genres: Genre[];
}

export interface TvDetail {
  id: number;
  name: string;
  overview: string;
  first_air_date: string;
  last_air_date: string;
  number_of_seasons: number;
  number_of_episodes: number;
  vote_average: number;
  in_production: boolean;
  poster_path: string | null;
  backdrop_path: string | null;
  genres: Genre[];
}
