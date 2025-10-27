import React, { Component } from "react";

export default class Child extends Component {
  render() {
    return (
      <div>
        Hello {this.props.helloTitle} <p>{this.props.Gender}</p>
        <br />
        {/* <button onClick={this.props.handleOnClick} className="btn btn-primary">
          Change Name
        </button> */}
        <button
          onClick={() => {
            this.props.handleOnClick("yasuo");
          }}
          className="btn btn-primary"
        >
          Change Name
        </button>
      </div>
    );
  }
}
