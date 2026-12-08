import { useState } from "react";
import "./App.css";
import { useOutletContext, Link } from "react-router";
import { Outlet } from "react-router";
import Header from "../src/components/Header/Header.jsx";
import Search from "./components/UtilityComponents/Search.jsx";
import Filter from "./components/UtilityComponents/Filter.jsx";
import MoviesList from "./components/UtilityComponents/MoviesList.jsx";

const movies = [
  { id: 1, title: "Inception", year: 2010, runtime: 148, directorId: 1 },
  { id: 2, title: "Interstellar", year: 2014, runtime: 169, directorId: 3 },
  { id: 3, title: "The Dark Knight", year: 2008, runtime: 152, directorId: 1 },
  { id: 4, title: "Batman Begins", year: 2005, runtime: 140, directorId: 1 },
  {
    id: 5,
    title: "The Dark Knight Rises",
    year: 2012,
    runtime: 164,
    directorId: 1,
  },
  { id: 6, title: "Dunkirk", year: 2017, runtime: 106, directorId: 1 },
  { id: 7, title: "Tenet", year: 2020, runtime: 150, directorId: 1 },
  { id: 8, title: "The Matrix", year: 1999, runtime: 136, directorId: 1 },
];

function App() {
  return (
    <>
      <Header />

      <MoviesList />
      <Outlet context={{ movies: movies }} />
    </>
  );
}

export default App;
