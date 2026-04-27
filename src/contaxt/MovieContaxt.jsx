import { createContext, useState } from "react";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [search, setSearch] = useState("");

  const [type, setType] = useState("movie");

  return (
    <MovieContext.Provider
      value={{
        search,
        setSearch,
        type,
        setType,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};