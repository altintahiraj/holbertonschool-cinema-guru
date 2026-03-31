import { useState, useEffect } from 'react';
import axios from 'axios';
import './dashboard.css';
import Filter from '../../components/movies/Filter.jsx';
import MovieCard from '../../components/movies/MovieCard.jsx';
import Button from '../../components/general/Button.jsx';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [minYear, setMinYear] = useState(1970);
  const [maxYear, setMaxYear] = useState(2022);
  const [genres, setGenres] = useState([]);
  const [sort, setSort] = useState('');
  const [title, setTitle] = useState('');
  const [page, setPage] = useState(1);

  const loadMovies = async (pageNum) => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      if (!accessToken) return;
      const response = await axios.get(
        'http://localhost:8000/api/titles/advancedsearch',
        {
          headers: { Authorization: `Bearer ${accessToken}` },
          params: {
            minYear,
            maxYear,
            genres: genres.join(','),
            title,
            sort,
            page: pageNum,
          },
        }
      );
      if (pageNum === 1) {
        setMovies(response.data.titles || response.data);
      } else {
        setMovies((prev) => [
          ...prev,
          ...(response.data.titles || response.data),
        ]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    setPage(1);
    loadMovies(1);
  }, [title, sort, genres, minYear, maxYear]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadMovies(nextPage);
  };

  return (
    <div>
      <Filter
        minYear={minYear}
        setMinYear={setMinYear}
        maxYear={maxYear}
        setMaxYear={setMaxYear}
        sort={sort}
        setSort={setSort}
        genres={genres}
        setGenres={setGenres}
        title={title}
        setTitle={setTitle}
      />
      <div className="movieContainer">
        {movies.map((movie) => (
          <MovieCard key={movie.id || movie.imdbId} movie={movie} />
        ))}
      </div>
      <Button label="Load More.." onClick={handleLoadMore} className="loadBtn" />
    </div>
  );
};

export default HomePage;
