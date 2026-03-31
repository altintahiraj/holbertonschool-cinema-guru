import { useState, useEffect } from 'react';
import axios from 'axios';
import './dashboard.css';
import MovieCard from '../../components/movies/MovieCard.jsx';

const WatchLater = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const accessToken = localStorage.getItem('accessToken');
        if (!accessToken) return;
        const response = await axios.get(
          'http://localhost:8000/api/titles/watchlater/',
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );
        setMovies(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="pageTitle">
        Movies To Watch Later
        <span className="pageTitleUnderline" />
      </h1>
      <div className="movieContainer">
        {movies.map((movie) => (
          <MovieCard key={movie.id || movie.imdbId} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default WatchLater;
