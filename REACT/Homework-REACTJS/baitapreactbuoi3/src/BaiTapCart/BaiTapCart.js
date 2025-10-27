import React, { Component } from "react";
import AddToCart from "./AddToCart";
import HeaderShop from "./HeaderShop";
import RenderShoeList from "./RenderShoeList";

export default class BaiTapCart extends Component {
  render() {
    return (
      <div>
        <HeaderShop />
        <RenderShoeList />
      </div>
    );
  }
}
