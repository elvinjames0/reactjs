import React, { Component } from "react";

export default class BaitapChonXe extends Component {
  state = {
    urlImg: "./img/red-car.jpg",
    imgArr: [
      "./img/red-car.jpg",
      "./img/black-car.jpg",
      "./img/silver-car.jpg",
    ],
    arrImg: [
      { img: "./img/red-car.jpg", color: "btn-danger", name: "red" },
      { img: "./img/black-car.jpg", color: "btn-dark", name: "dark" },
      { img: "./img/silver-car.jpg", color: "btn-secondary", name: "silver" },
    ],
  };
  handleChangeCar = (url) => {
    this.setState({ urlImg: url });
  };
  render() {
    return (
      <div className="container">
        <div className="row">
          <div className="col-6">
            <img className="w-100" src={this.state.urlImg} alt="" />
          </div>
          <div>
            {/* <button
              onClick={() => {
                this.handleChangeCar("./img/red-car.jpg");
              }}
              className="btn btn-danger"
            >
              Red
            </button>
            <button
              onClick={() => {
                this.handleChangeCar("./img/black-car.jpg");
              }}
              className="btn btn-dark mx-5"
            >
              Black
            </button>
            <button
              onClick={() => {
                this.handleChangeCar("./img/silver-car.jpg");
              }}
              className="btn btn-secondary"
            >
              Silver
            </button> */}
            {this.state.arrImg.map((e) => {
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
        {this.state.imgArr.map((url) => {
          return <img style={{ width: "150px", margin: "30px" }} src={url} />;
        })}
      </div>
    );
  }
}
