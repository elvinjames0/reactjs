import React, { Component } from "react";
import ModalConfirm from "./ModalConfirm";
import { connect } from "react-redux";
import { TANG_GIAM_SANPHAM, XOA_SAN_PHAM } from "./redux/constants/constant";

class Cart extends Component {
  render() {
    // console.log("gioHang", this.props?.gioHang);
    return (
      <div className="container">
        <h4>Số lượng sản phẩm trong giỏ hàng: {this.props.gioHang.length}</h4>

        <ModalConfirm isOpenModal={this.props.isOpenModal} />
        <table className="table">
          <thead>
            <td>ID</td>
            <td>Tên sản phảm</td>
            <td>Giá sản phẩm</td>
            <td>Số lượng</td>
            <td>Thao tác</td>
          </thead>
          <tbody>
            {this.props.gioHang.map((item) => {
              return (
                <tr>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                  <td>
                    <button
                      onClick={() => {
                        this.props.handleTangGiamSoLuong(item.id, 1);
                      }}
                      className="btn btn-success"
                    >
                      +
                    </button>
                    <span className="mx-2">{item?.soLuong}</span>
                    <button
                      onClick={() => {
                        this.props.handleTangGiamSoLuong(item.id, -1);
                      }}
                      className="btn btn-secondary"
                    >
                      -
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        this.props.handleXoaSanPham(item.id);
                      }}
                      className="btn btn-danger"
                    >
                      Xoá
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
}
let mapStateToProps = (state) => {
  return {
    gioHang: state.shoeShopReducer.gioHang,
  };
};

let mapDispatchToProps = (dispatch) => {
  return {
    handleXoaSanPham: (idSanPham) => {
      dispatch({
        type: XOA_SAN_PHAM,
        payload: idSanPham,
      });
    },
    handleTangGiamSoLuong: (id, giaTri) => {
      dispatch({
        type: TANG_GIAM_SANPHAM,
        payload: { id, giaTri },
      });
    },
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Cart);
