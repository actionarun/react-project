import React from "react";
import { useNavigate } from "react-router-dom";

function MoviesCart({ product }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      {/* Poster */}
      <img
        src={product.Poster !== "N/A" ? product.Poster : "https://via.placeholder.com/300x400"}
        alt={product.Title}
        className="h-64 w-full object-cover"
      />

      {/* Content */}
      <div className="p-3">
        <h3 className="font-semibold text-lg truncate">
          {product.Title}
        </h3>

        <p className="text-gray-500 text-sm">
          {product.Year}
        </p>

        {/* Button */}
        <button
          onClick={() => navigate(`/details/${product.imdbID}`)}
          className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white py-1 rounded-md transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default MoviesCart;