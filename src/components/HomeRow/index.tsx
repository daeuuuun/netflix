import React, { useRef, useState } from "react";
import { Movie } from "../types";
import HoverCard from "../HoverCard";
import styles from "./styles.module.css";

interface HomeRowProps {
  title: string;
  movies: Movie[];
}

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const HomeRow: React.FC<HomeRowProps> = ({ title, movies }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const scrollLeft = () => rowRef.current?.scrollBy({ left: -window.innerWidth / 2, behavior: "smooth" });
  const scrollRight = () => rowRef.current?.scrollBy({ left: window.innerWidth / 2, behavior: "smooth" });

  return (
    <section className={styles.row}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.wrapper}>
        <button className={styles.leftBtn} onClick={scrollLeft} aria-label="이전">‹</button>

        <div className={styles.movies} ref={rowRef}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              className={styles.posterWrapper}
              onMouseEnter={() => {
                console.log("Hover:", movie.title || movie.name);
                setHoveredId(movie.id);
              }}
              onMouseLeave={() => setHoveredId((id) => (id === movie.id ? null : id))}
            >
              <img
                src={
                  movie.poster_path
                    ? `${IMAGE_BASE}${movie.poster_path}`
                    : "https://via.placeholder.com/200x300?text=No+Image"
                }
                alt={movie.title || movie.name}
                className={styles.poster}
              />

              {hoveredId === movie.id && <HoverCard movie={movie} />}
            </div>
          ))}
        </div>

        <button className={styles.rightBtn} onClick={scrollRight} aria-label="다음">›</button>
      </div>
    </section>
  );
};

export default HomeRow;
