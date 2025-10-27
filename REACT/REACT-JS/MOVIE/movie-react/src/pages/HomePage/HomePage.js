import React, { useEffect, useState } from "react";
import { movieService } from "../../services/MovieService";
import _ from "lodash";
import MovieCarousel from "./MovieCarousel/MovieCarousel";
import "./HomePage.css";

export default function HomePage() {
  const [movieList, setMovieList] = useState([]);
  useEffect(() => {
    let fetchMovieList = async () => {
      let result = await movieService.getMovieList();
      let chunkedList = _.chunk(result.data.content, 8);
      setMovieList(chunkedList);
    };
    fetchMovieList();
  }, []);

  return (
    <div>
      <div id="carousel_homepage" className="container mx-auto">
        <MovieCarousel chunkedList={movieList} />
      </div>
    </div>
  );
}
