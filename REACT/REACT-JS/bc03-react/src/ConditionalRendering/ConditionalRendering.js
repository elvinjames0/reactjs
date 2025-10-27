import React, { Component } from "react";

export default class ConditionalRendering extends Component {
  render() {
    let isLogin = true;
    let handleLogin = () => {
      isLogin = true;
      console.log(isLogin);
    };
    let handleLogout = () => {
      isLogin = false;
      console.log(isLogin);
    };
    let renderLogin = () => {
      if (isLogin) {
        return (
          <div>
            <h3 className="text-success">Hello alice</h3>
            <button onClick={handleLogout} className="btn btn-success">
              Log Out
            </button>
          </div>
        );
      } else {
        return (
          <div>
            <h3 className="text-warning">Hello yasuo </h3>
            <button onClick={handleLogin} className="btn btn-danger">
              Log in
            </button>
          </div>
        );
      }
    };
    return <div className="container py-5">{renderLogin()}</div>;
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
