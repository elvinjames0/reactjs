import { Carousel } from "antd";
import React from "react";
import MovieItem from "../MovieItem/MovieItem";

const MovieCarousel = ({ chunkedList }) => {
  const onChange = (currentSlide) => {
    console.log(currentSlide);
  };

  return (
    <Carousel afterChange={onChange}>
      {chunkedList.map((movie, index) => {
        return (
          <div className=" h-max w-full  py-20">
            <div className="grid grid-cols-4 gap-10">
              {movie.map((item) => {
                return <MovieItem item={item} />;
              })}
            </div>
          </div>
        );
      })}
    </Carousel>
  );
};

export default MovieCarousel;
