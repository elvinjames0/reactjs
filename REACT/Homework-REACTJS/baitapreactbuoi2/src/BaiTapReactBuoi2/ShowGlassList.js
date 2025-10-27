import React, { Component } from "react";
import ListGlass from "./dataGlasses.json";

export default class ShowGlassList extends Component {
  state = {
    id: 0,
    price: "",
    name: "",
    url: "",
    desc: "",
    urlModel: "./img/model.jpg", 
  };
  renderGlassList = () => {
    return ListGlass.map((item, index) => {
      return (
        <img
          key={index}
          src={item.url}
          className="w-25 col-4"
          onClick={() => {
            this.handleChangeGlass(item.id);
          }}
        />
      );
    });
  };
  handleChangeGlass = (id) => {
    let index = ListGlass.findIndex((item) => {
      return item.id == id;
    });
    let newGlass = ListGlass[index];
    this.setState({
      id: newGlass.id,
      price: newGlass.price + "$",
      name: newGlass.name,
      url: newGlass.url,
      desc: newGlass.desc,
    });
  };
  render() {
    return (
      <div className="w-100">
        <div className="row">
          <div className="col-6 w-100">{this.renderGlassList()}</div>
          <div className="col-6">
            <img
              className="w-50"
              src={this.state.urlModel}
              style={{ position: "relative" }}
            />  
            <img
              src={this.state.url}
              style={{
                position: "absolute",
                top: "120px",
                left: "2px",
                marginLeft: "309px",
                width: "155px",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "0",
                width: "377px",
                left: "202px",
                background: "rgba( 163, 255, 255, 0.3 )",
                boxShadow: "0 8px 32px 0 rgba( 31, 38, 135, 0.37 )",
                backdrop: "blur( 0px )",
                borderRadius: "10px",
                border: "1px solid rgba( 255, 255, 255, 0.18 )",
              }}
            >
              <p>Price : {this.state.price}</p>
              <p>Name : {this.state.name}</p>
              <p>Description : {this.state.desc}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
