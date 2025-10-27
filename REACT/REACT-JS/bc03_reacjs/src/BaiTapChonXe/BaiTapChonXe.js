import React, { Component } from "react";
import DemoState from "../DemoState/DemoState";

export default class BaiTapChonXe extends Component {
  state = {
    urlImg: "./img/car/red-car.jpg",

    imgArr: [
      { img: "./img/car/red-car.jpg", color: "btn-danger", name: "red" },
      {
        img: "./img/car/silver-car.jpg",
        color: "btn-secondary",
        name: "silver",
      },
      { img: "./img/car/black-car.jpg", color: "btn-dark", name: "black" },
    ],
  };
  handleChangeCar = (url) => {
    this.setState({ urlImg: url });
  };
  render() {
    return (
      <div className=" container py-5">
        <div className="row">
          <div className="col-6">
            <img className="w-100" src={this.state.urlImg} alt="" />
          </div>
          <div className="py-5">
            {this.state.imgArr.map((e) => {
              return (
                <button
                  onClick={() => {
                    this.handleChangeCar(e.img);
                  }}
                  className={"btn " + e.color}
                >
                  {e.name}
                </button>
              );
            })}
          </div>
        </div>
        {this.state.imgArr.map((url, index) => {
          return (
            <img
              key={index}
              style={{ width: "150px", margin: "30px" }}
              src={url.img}
            />
          );
        })}
      </div>
    );
  }
}

// 1 10
