import React, { Component } from "react";
import { connect } from "react-redux/es/exports";
class Background extends Component {
  render() {
    return (
      <div>
        <img
          className="layout"
          src="./bgmovie.jpg"
          alt=""
          style={{ width: "1536px" }}
        />
      </div>
    );
  }
}
export default connect()(Background);
