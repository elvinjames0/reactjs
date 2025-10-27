import React, { Component } from "react";
export default class EventBiding extends Component {
  username = "thành";
  handleClickMe = (username) => {
    console.log(`yes ${username}`);
  };

  render() {
    return (
      <div>
        <button
          onClick={() => {
            this.handleClickMe("alice");
          }}
          className="btn btn-warning"
        >
          Click me
        </button>
      </div>
    );
  }
}
