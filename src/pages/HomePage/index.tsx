import React, { useEffect, useState } from "react";
import { fetchTrending, fetchTopRated, fetchVideos } from "../../api/tmdb";
import { Movie } from "../../components/types";
import styles from "./styles.module.css";
import HomeHero from "../../components/HomeHero";
import HomeRow from "../../components/HomeRow";

const HomePage: React.FC = () => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);

  useEffect(() => {
    async function loadData() {
      const trendingData = await fetchTrending();

      // 예고편 있는 영화 찾기
      for (let i = 0; i < trendingData.length; i++) {
        const candidate = trendingData[i];
        const type = candidate.title ? "movie" : "tv";
        const trailerKey = await fetchVideos(candidate.id, type);
        if (trailerKey) {
          setHeroMovie(candidate); // 예고편 있는 영화만 Hero로 세팅
          break;
        }
      }

      const topRatedData = await fetchTopRated();
      setTopRated(topRatedData);
      setTrending(trendingData);
    }
    loadData();
  }, []);

  return (
    <div className={styles.home}>
      <HomeHero movie={heroMovie} />
      <HomeRow title="오늘의 콘텐츠" movies={trending} />
      <HomeRow title="인기 급상승" movies={topRated} />
    </div>
  );
};


export default HomePage;
