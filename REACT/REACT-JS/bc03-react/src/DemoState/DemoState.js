import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class DemoState extends Component {
  state = {
    isLogin: false,
    username: "alice",
  };
  render() {
    let handleLogin = () => {
      this.setState({ isLogin: true });
      // console.log(this.state.isLogin);
    };
    let handleLogout = () => {
      this.setState({ isLogin: false });
      // console.log(this.state.isLogin);
    };

    let renderLogin = () => {
      if (this.state.isLogin) {
        return (
          <div>
            <h3 className="text-success">Hello alice</h3>
            <button onClick={handleLogout} className="btn0 btn-success">
              Log Out
            </button>
          </div>
        );
      } else {
        return (
          <div>
            <h3 className="text-warning">bye alice </h3>
            <button onClick={handleLogin} className="btn btn-danger">
              Log in
            </button>
          </div>
        );
      }
    };
    return (
      <div className="container py-5">
        <div>{renderLogin()}</div>
      </div>
    );
    // return <div>{isLogin ? "yes" : "no"}</div>;
    // return (
    //   <div>
    //     {isLogin ? (
    //       <h3 className="text-success">Hello alice</h3>
    //     ) : (
    //       <h3 className="text-warning">Hello yasuo </h3>
    //     )}
    //   </div>
    // );
  }
}
