import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import type { Movie } from "../types/movie";

const MovieDetailsView: React.FC = () => {
  const { tmdbApiUrl, count, increment } = useAppContext();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [movie, setMovie] = useState<Movie>({
    id: 0,
    title: "",
    overview: "",
    poster_path: "",
    release_date: Date.now().toString(),
    runtime: 0,
    status: "",
    genres: [],
  });

  const getMovie = async () => {
    setLoading(true);
    const url = `${tmdbApiUrl}/movie/${id}?language=en-US`;
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
      },
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      console.log(data);
      setMovie(data);
    } catch (error) {
      console.error("Error fetching movie details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovie();
  }, [id]);

  return (
    <div>
      {loading && (
        <div
          className="spinner-border text-primary d-block text-center mb-5"
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      )}

      {!loading && (
        <div className="row mb-5">
          <div className="col-md-3">
            {movie.poster_path && (
              <img
                width="200"
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={`${movie.title} poster`}
              />
            )}
          </div>
          <div className="col-md-9">
            <h2>{movie.title}</h2>
            <div>
              {movie.release_date}
              <span className="mx-2">{movie.runtime} min</span>
              {movie.genres &&
                movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="badge rounded-pill bg-info shadow-sm mx-2"
                  >
                    {genre.name}
                  </span>
                ))}
            </div>
            <div>Status: {movie.status}</div>
            <h3>Overview</h3>
            <p>{movie.overview}</p>
          </div>
        </div>
      )}

      <div className="my-5 d-flex justify-content-between">
        <Link className="btn btn-primary" to="/movies">
          Back
        </Link>
        <button className="btn btn-outline-secondary" onClick={increment}>
          Count is: {count}
        </button>
      </div>
    </div>
  );
};

export default MovieDetailsView;
