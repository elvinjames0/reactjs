import React, { Component } from "react";

export default class PropsChilden extends Component {
  render() {
    return <div>PropsChildren:{this.props.children}</div>;
  }
}
