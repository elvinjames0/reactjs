import { Component } from "react";

export default class DemoReactJs extends Component {
  state = {
    isLogin: true,
  };
  handleLogIn = () => {
    this.setState({ isLogin: true });
  };
  handleLogout = () => {
    this.setState({ isLogin: false });
  };
  handleRender = () => {
    if (this.state.isLogin) {
      return <div>welcome to react</div>;
    } else {
      return <div>kut</div>;
    }
  };
  render() {
    return <div>{this.handleRender()}</div>;
  }
}
