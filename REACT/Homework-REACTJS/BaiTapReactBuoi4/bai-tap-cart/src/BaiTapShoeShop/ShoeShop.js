import React, { Component } from "react";

import Cart from "./Cart";
import { shoeList } from "./dataShoeShope";
import ProductItem from "./ProductItem";
import Productlist from "./Productlist";

export default class ShoeShop extends Component {
  state = {
    productList: shoeList,
    cart: [],
  };

  handleAddToCart = (shoe) => {
    let cloneCart = [...this.state.cart];
    let index = cloneCart.findIndex((item) => {
      return item.id == shoe.id;
    });
    if (index == -1) {
      let newShoe = { ...shoe, soLuong: 1 };
      cloneCart.push(newShoe);
    } else {
      cloneCart[index].soLuong++;
    }

    this.setState({ cart: cloneCart });
  };

  handleXoaSanPham = (id) => {
    let cloneCart = [...this.state.cart];
    let index = cloneCart.findIndex((item) => {
      return item.id == id;
    });
    if (index !== -1) {
      cloneCart.splice(index, 1);
      this.setState({ cart: cloneCart });
    }
  };

  handLeTangGiamSoLuong = (id, giaTri) => {
    let cloneCart = [...this.state.cart];
    let index = cloneCart.findIndex((item) => {
      return item.id == id;
    });
    if (index !== -1) {
      cloneCart[index].soLuong += giaTri;
    }
    if (cloneCart[index].soLuong == 0) {
      cloneCart.splice(index, 1);
    }
    this.setState({ cart: cloneCart });
  };
  // *
  render() {
    return (
      <div>
        <Productlist
          handleThemSanPham={this.handleAddToCart}
          productList={this.state.productList}
        />
        <h4>Giỏ hàng của bạn: {this.state.cart.length} sản phẩm</h4>
        {this.state.cart.length > 0 && (
          <Cart
            handLeTangGiamSoLuong={this.handLeTangGiamSoLuong}
            handleXoaSanPham={this.handleXoaSanPham}
            cart={this.state.cart}
          />
        )}
      </div>
    );
  }
}
