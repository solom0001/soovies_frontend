import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, Link } from "react-router";
import "./index.css";
import App from "./App.jsx";
import Movie from "./pages/Movie/Movie.jsx";
import Publisher from "./pages/Publisher/Publisher.jsx";
import Publishers from "./pages/Publishers/Publishers.jsx";
import Genres from "./pages/Genres/Genres.jsx";
import NotFound from "./pages/NotFound.jsx";
import Users from "./pages/Users/Users.jsx";
import User from "./pages/User/User.jsx";
import Movies from "./pages/Movies/Movies.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Movies />} />
          <Route path="/publishers" element={<Publishers />} />
          <Route path="/publishers/:id" element={<Publisher />} />
          <Route path="/genres" element={<Genres />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="/movies/:id" element={<Movie />} />
          <Route path="/*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
