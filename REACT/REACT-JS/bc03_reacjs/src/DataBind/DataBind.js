import React, { Component } from "react";

let sytleText = {
  backgroundColor: "black",
  fontSize: "30px",
};

export default class DataBind extends Component {
  username = "Alice Nguyễn";
  renderIntroduce = () => {
    return <div> Tôi yêu Việt Namese</div>;
  };
  render() {
    let username = "Bob";

    let renderIntroduce = () => {
      return <div> Tôi yêu Việt Nam</div>;
    };

    let usernameClass = "text-danger";
    return (
      <div style={sytleText} className={usernameClass}>
        Hello: {this.username} {this.renderIntroduce()}
      </div>
    );
  }
}
