import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import Search from "../components/Search";
import MoviesCart from "../components/MoviesCart";
import { MovieContext } from "../contaxt/MovieContaxt";

function Home() {
  const { search, type } = useContext(MovieContext);

  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [error, setError] = useState("");

  const API_KEY = "a7bd1622";

  const fetchMovies = async () => {
    try {
      setError("");

      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}&type=${type}&page=${page}`
      );

      if (res.data.Response === "True") {
        setMovies(res.data.Search);
        setTotalResults(res.data.totalResults);
      } else {
        setMovies([]);
        setError(res.data.Error);
      }
    } catch {
      setError("Something went wrong 😢");
    }
  };

  
  const handleSearch = () => {
    setPage(1);
    fetchMovies();
  };


  useEffect(() => {
    if (page > 1 || type) {
      fetchMovies();
    }
  }, [page, type]);

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div>
      {/*  Search */}
      <Search onSearch={handleSearch} />

      {/* Error */}
      {error && <p className="text-red-500 text-center">{error}</p>}

      {/* Movies Grid */}
      <div className="grid grid-cols-4 gap-4 p-4">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <MoviesCart key={movie.imdbID} product={movie} />
          ))
        ) : (
          !error && <p className="col-span-4 text-center">No movies found</p>
        )}
      </div>

      {/*Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-4 mb-5">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="bg-gray-300 px-3 py-1"
          >
            Prev
          </button>

          <span>{page} / {totalPages}</span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="bg-gray-300 px-3 py-1"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;