import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Layout from "./components/Layout";
import Genres from "./pages/Genres";
import BestFilms from "./pages/BestFilms";
import Movies from "./pages/Movies";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="movie/:id" element={<MovieDetails />} />
          <Route path="genres" element={<Genres />} />
          <Route path="best-films" element={<BestFilms />} />
          <Route path="movies" element={<Movies />} />

        </Route>
      </Routes>
    </Router>
  );
};

export default App;
