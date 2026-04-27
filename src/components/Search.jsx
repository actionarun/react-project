import React, { useContext } from "react";
import { MovieContext } from "../contaxt/MovieContaxt";

function Search({ onSearch }) {
  const { search, setSearch, type, setType } =
    useContext(MovieContext);

  return (
    <div className="flex justify-center mt-4 gap-3">

      <input
        type="text"
        placeholder="search movie"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border-2 py-2 px-2 rounded-md w-1/4"
      />

      <button
        onClick={onSearch}
        className="bg-blue-500 text-white px-4 rounded-md"
      >
        Search
      </button>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border-2 px-2 rounded-md"
      >
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>

    </div>
  );
}

export default Search;