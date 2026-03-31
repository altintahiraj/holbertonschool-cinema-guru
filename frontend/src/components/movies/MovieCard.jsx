import { useState, useEffect } from 'react';
import axios from 'axios';
import './movies.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faClock } from '@fortawesome/free-solid-svg-icons';

const FALLBACK = 'https://via.placeholder.com/300x240?text=No+Image';

const MovieCard = ({ movie }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    movie?.imageurls?.[0] || FALLBACK
  );

  useEffect(() => {
    const fetchLists = async () => {
      try {
        const accessToken = localStorage.getItem('accessToken');
        if (!accessToken || !movie?.imdbId) return;
        const headers = { Authorization: `Bearer ${accessToken}` };

        const [favRes, watchRes] = await Promise.all([
          axios.get('http://localhost:8000/api/titles/favorite/', { headers }),
          axios.get('http://localhost:8000/api/titles/watchlater/', { headers }),
        ]);

        setIsFavorite(favRes.data.some((m) => m.imdbId === movie.imdbId));
        setIsWatchLater(watchRes.data.some((m) => m.imdbId === movie.imdbId));
      } catch (error) {
        console.log(error);
      }
    };
    fetchLists();
  }, [movie?.imdbId]);

  const handleClick = async (type) => {
    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) return;
    const headers = { Authorization: `Bearer ${accessToken}` };
    const isActive = type === 'favorite' ? isFavorite : isWatchLater;
    const setState = type === 'favorite' ? setIsFavorite : setIsWatchLater;

    try {
      if (isActive) {
        await axios.delete(
          `http://localhost:8000/api/titles/${type}/${movie.imdbId}`,
          { headers }
        );
        setState(false);
      } else {
        await axios.post(
          `http://localhost:8000/api/titles/${type}/${movie.imdbId}`,
          {},
          { headers }
        );
        setState(true);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="movieCard">
      <div className="movieCardImageWrapper">
        <img
          src={imgSrc}
          alt={movie?.title || 'Movie'}
          onError={() => setImgSrc(FALLBACK)}
        />

        <div className="movieCardActions">
          <span
            className={`movieCardIcon ${isWatchLater ? 'active' : ''}`}
            onClick={() => handleClick('watchlater')}
            title="Watch Later"
          >
            <FontAwesomeIcon icon={faClock} />
          </span>
          <span
            className={`movieCardIcon ${isFavorite ? 'active' : ''}`}
            onClick={() => handleClick('favorite')}
            title="Favorite"
          >
            <FontAwesomeIcon icon={faStar} />
          </span>
        </div>

        <div className="movieCardTitle">{movie?.title}</div>
      </div>

      <div className="movieCardBody">
        <p className="movieCardSynopsis">
          {movie?.synopsis || '- Not Available -'}
        </p>
        <ul className="genresContainer">
          {movie?.genres?.map((genre, index) => (
            <li key={index} className="movieGenre">
              {genre}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MovieCard;
