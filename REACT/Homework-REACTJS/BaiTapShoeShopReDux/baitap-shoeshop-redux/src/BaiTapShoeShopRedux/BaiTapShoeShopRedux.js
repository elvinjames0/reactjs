import React, { Component, useEffect, useState } from "react";
import Cart from "./Cart";
import { dataShoeShop } from "./dataShoeShope";
import ProductItem from "./ProductItem";
import Productlist from "./Productlist";

export default class BaiTapShoeShopRedux extends Component {
  state = {
    productList: dataShoeShop,
    gioHang: [],
    isOpenModal: false,
  };
  handleOpenModal = () => {
    this.setState({ isOpenModal: true });
  };
  handleCloseModal = () => {
    this.setState({ isOpenModal: false });
  };

  handleAddToCart = (sanPham) => {
    let cloneGioiHang = [...this.state.gioHang];

    let index = cloneGioiHang.findIndex((item) => {
      return item.id == sanPham.id;
    });
    if (index == -1) {
      let newSanPham = { ...sanPham, soLuong: 1 };
      cloneGioiHang.push(newSanPham);
    } else {
      cloneGioiHang[index].soLuong++;
    }
    this.setState({ gioHang: cloneGioiHang });
  };

  handleXoaSanPham = (idSanPham) => {
    let cloneGioiHang = [...this.state.gioHang];
    let index = cloneGioiHang.findIndex((item) => {
      return item.id == idSanPham;
    });
    if (index !== -1) {
      cloneGioiHang.splice(index, 1);
      this.setState({ gioHang: cloneGioiHang });
    }
  };
  handleTangGiamSoLuong = (idSanPham, giaTri) => {
    let cloneGioiHang = [...this.state.gioHang];
    let index = cloneGioiHang.findIndex((item) => {
      return item.id == idSanPham;
    });
    if (index !== -1) {
      cloneGioiHang[index].soLuong += giaTri;
    }
    if (cloneGioiHang[index].soLuong == 0) {
      cloneGioiHang.splice(index, 1);
    }
    cloneGioiHang[index].soLuong == 0 && this.handleOpenModal();
    this.setState({ gioHang: cloneGioiHang });
  };
  render() {
    return (
      <div>
        <Productlist />
        <Cart
          isOpenModal={this.state.isOpenModal}
          handleTangGiamSoLuong={this.handleTangGiamSoLuong}
        />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </div>
    );
  }
}
// state management

// npm i redux react-redux
