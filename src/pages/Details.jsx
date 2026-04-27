import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "a7bd1622";

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
        );

        if (res.data.Response === "True") {
          setMovie(res.data);
        } else {
          setError(res.data.Error);
        }
      } catch {
        setError("Failed to load details");
      }
    };

    fetchDetails();
  }, [id]);

  if (error) return <h2>{error}</h2>;
  if (!movie) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <img src={movie.Poster} width="200" />
      <h1>{movie.Title}</h1>
      <p><b>Year:</b> {movie.Year}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Plot:</b> {movie.Plot}</p>
      <p><b>Actors:</b> {movie.Actors}</p>
      <p><b>Rating:</b> {movie.imdbRating}</p>
    </div>
  );
}

export default Details;