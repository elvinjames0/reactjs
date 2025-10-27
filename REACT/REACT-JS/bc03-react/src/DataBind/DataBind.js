import React, { Component } from "react";
// let styles = {
//   backgroundColor: "black",
//   fontSize: "30px",
// };

export default class DataBind extends Component {
  username = "Yasuo";
  age = 20;
  render() {
    let username = "alice";
    let usernameClass = "text-danger";
    let rederIntroduce = () => {
      return <div>Yasuoooooooooooooo </div>;
    };
    return (
      <div
        style={{ backgroundColor: "black", fontSize: "30px" }}
        className={usernameClass}
      >
        Hello {username} {rederIntroduce()}
      </div>
    );
  }
}
