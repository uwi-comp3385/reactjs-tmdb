import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import type { Movie } from "../types/movie";
import MovieCard from "../components/MovieCard";

const MoviesView: React.FC = () => {
  const { tmdbApiUrl } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const getMovies = async () => {
    setLoading(true);

    const url = `${tmdbApiUrl}/movie/now_playing?language=en-US&include_adult=false&page=1`;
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
      setMovies(data.results);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (searchTerm === "") {
      getMovies();
      return;
    }

    const url = `${tmdbApiUrl}/search/movie?query=${searchTerm}&language=en-US&include_adult=false&page=1`;
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
      },
    };

    fetch(url, options)
      .then((response) => response.json())
      .then((data) => {
        setMovies(data.results);
      })
      .catch((error) => console.error("Error searching movies:", error))
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <>
      <h1>Movies</h1>
      <form onSubmit={searchMovies}>
        <div className="mb-5 input-group w-50">
          <input
            type="text"
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter Search Term"
          />
          <button className="btn btn-success" type="submit">
            Search
          </button>
        </div>
      </form>
      <div>
        {loading && (
          <div
            className="spinner-border text-primary d-block text-center mb-5"
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        )}

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </>
  );
};

export default MoviesView;
