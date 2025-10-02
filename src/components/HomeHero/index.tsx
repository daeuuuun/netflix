import React, { useEffect, useState } from "react";
import { Movie } from "../types";
import { fetchVideos } from "../../api/tmdb";
import styles from "./styles.module.css";

interface HomeHeroProps {
  movie: Movie | null;
}

const HomeHero: React.FC<HomeHeroProps> = ({ movie }) => {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  useEffect(() => {
    if (movie) {
      fetchVideos(movie.id).then((key) => {
        console.log("🎬 Trailer Key:", key, "for movie:", movie.title || movie.name);
        setTrailerKey(key);
      });
    }
  }, [movie]);

  if (!movie) return null;

  return (
    <section className={styles.hero}>
      {trailerKey ? (
        <iframe
          className={styles.bgVideo}
          src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&loop=1&playlist=${trailerKey}`}
          title="YouTube trailer"
          allow="autoplay; fullscreen"
        ></iframe>
      ) : (
        <img
          className={styles.bgImage}
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title || movie.name}
        />
      )}

      <div className={styles.content}>
        <h1>{movie.title || movie.name}</h1>
        <p>{movie.overview}</p>
        <div className={styles.buttons}>
          <button>▶ 재생</button>
          <button>ℹ 상세정보</button>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
