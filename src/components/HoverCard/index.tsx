import React, { useEffect, useState } from "react";
import { Movie, Genre, MovieDetail, TvDetail } from "../types";
import { fetchVideos, fetchMovieDetail, fetchTvDetail } from "../../api/tmdb";
import styles from "./styles.module.css";

interface HoverCardProps {
  movie: Movie;
}

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const HoverCard: React.FC<HoverCardProps> = ({ movie }) => {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [detail, setDetail] = useState<MovieDetail | TvDetail | null>(null);

  useEffect(() => {
    const type = movie.title ? "movie" : "tv";
    let isMounted = true;

    async function load() {
      try {
        const key = await fetchVideos(movie.id, type);
        if (!isMounted) return;
        setTrailerKey(key);

        const data = type === "movie"
          ? await fetchMovieDetail(movie.id)
          : await fetchTvDetail(movie.id);

        if (!isMounted) return;
        setDetail(data);
      } catch (err) {
        console.error("HoverCard fetch error:", err);
      }
    }

    load();
    return () => { isMounted = false; };
  }, [movie]);

  if (!detail) {
    return (
      <div className={styles.card}>
        <div className={styles.loading}>불러오는 중...</div>
      </div>
    );
  }

  const title = movie.title || movie.name;
  const genres = detail.genres?.map((g: Genre) => g.name).join(" • ");

  const fallbackBackdrop =
    movie.backdrop_path || movie.poster_path
      ? `${IMAGE_BASE}${movie.backdrop_path || movie.poster_path}`
      : "https://via.placeholder.com/500x280?text=No+Image";

  return (
    <div className={styles.card}>
      <div className={styles.preview}>
        {trailerKey ? (
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0`}
            title={`${title} trailer`}
            className={styles.video}
            allow="autoplay; fullscreen"
          />
        ) : (
          <img src={fallbackBackdrop} alt={title} className={styles.image} />
        )}
      </div>

      <div className={styles.info}>
        <h4>{title}</h4>

        <div className={styles.buttons}>
          <button aria-label="재생">▶</button>
          <button aria-label="내가 찜한 콘텐츠에 추가">＋</button>
          <button aria-label="좋아요">♥</button>
          <button aria-label="자세히보기">˅</button>
        </div>

        <p className={styles.meta}>
          ★ {detail.vote_average.toFixed(1)}{" "}
          {movie.title
            ? `• ${(detail as MovieDetail).runtime}분`
            : `• ${(detail as TvDetail).number_of_seasons}시즌`}
        </p>

        {genres && <p className={styles.genres}>{genres}</p>}
      </div>
    </div>
  );
};

export default HoverCard;