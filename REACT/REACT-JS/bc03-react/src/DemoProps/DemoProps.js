import React, { Component } from "react";
import Child from "./Child";
import PropsChilden from "./PropsChildren";
import { Fragment } from "react";
//* giao tiếp component với nhau (dữ liệu)
export default class DemoProps extends Component {
  state = {
    username: "alice",
    gender: "male",
  };

  handleChangeName = (name) => {
    this.setState({ username: name });
  };

  render() {
    return (
      <div>
        <Child
          helloTitle={this.state.username}
          Gender={this.state.gender}
          handleOnClick={this.handleChangeName}
        />
        <h2>DemoPropChildren</h2>
        <PropsChilden>i love vietnam</PropsChilden>
      </div>
    );
  }
}
