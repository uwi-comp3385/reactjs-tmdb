import React from "react";
import { Link } from "react-router-dom";
import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="card">
      <img
        className="card-img-top"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <div className="card-body">
        <h4 className="card-title fs-6">
          <Link className="text-decoration-none" to={`/movies/${movie.id}`}>
            {movie.title}
          </Link>
        </h4>
        <p className="card-text">{movie.release_date}</p>
      </div>
    </div>
  );
};

export default MovieCard;
