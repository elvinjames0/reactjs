import React, { Component } from "react";
import Cart from "./Cart";
import { dataShoeShop } from "./dataShoeShope";
import ProductItem from "./ProductItem";
import Productlist from "./Productlist";

export default class BaiTapShoeShop extends Component {
  state = {
    productList: dataShoeShop,
    gioHang: [],
    isOpenModal: false,
  };
  handleOpenModel = () => {
    this.setState({ isOpenModal: true });
  };
  handleCloseModel = () => {
    this.setState({ isOpenModal: false });
  };

  handleAddToCart = (sanPham) => {
    let cloneGioiHang = [...this.state.gioHang];
    let index = cloneGioiHang.findIndex((item) => {
      return item.id == sanPham.id;
    });
    if (index == -1) {
      // sản phẩm được thêm vào chưa có trong giỏ hàng
      let newSanPham = { ...sanPham, soLuong: 1 };
      cloneGioiHang.push(newSanPham);
    } else {
      // sản phẩm được thêm vào đã có trong giỏ hàng

      cloneGioiHang[index].soLuong++;
    }
    this.setState({ gioHang: cloneGioiHang });
  };
  handleXoaSanPham = (idSanPham) => {
    let cloneGioiHang = [...this.state.gioHang];

    let index = cloneGioiHang.findIndex((item) => {
      return item.id == idSanPham;
    });

    // console.log({ index });
    if (index !== -1) {
      cloneGioiHang.splice(index, 1);

      this.setState({ gioHang: cloneGioiHang });
    }
  };
  handLeTangGiamSoLuong = (id, giaTri) => {
    let cloneGioiHang = [...this.state.gioHang];

    let index = cloneGioiHang.findIndex((item) => {
      return item.id == id;
    });
    if (index !== -1) {
      cloneGioiHang[index].soLuong += giaTri;
    }
    // if (cloneGioiHang[index].soLuong == 0) {
    //   cloneGioiHang.splice(index, 1);
    // }
    if (cloneGioiHang[index].soLuong == 0) {
      this.handleOpenModel();
    }
    // cloneGioiHang[index].soLuong == 0 && this.handleOpenModel();
    this.setState({ gioHang: cloneGioiHang });
  };
  render() {
    return (
      <div>
        <Productlist
          handleThemSanPham={this.handleAddToCart}
          productList={this.state.productList}
        />
        <h4>
          Số số lượng sản phẩm trong giỏ hàng: {this.state.gioHang.length}{" "}
        </h4>

        {this.state.gioHang.length > 0 && (
          <Cart
            isOpenModal={this.state.isOpenModal}
            handleOpenModel={this.handleOpenModel}
            handleCloseModel={this.handleCloseModel}
            handLeTangGiamSoLuong={this.handLeTangGiamSoLuong}
            handleXoaSanPham={this.handleXoaSanPham}
            gioHang={this.state.gioHang}
          />
        )}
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
