import React, { Component } from "react";
import { connect } from "react-redux";
class DemoMiniRedux extends Component {
  render() {
    return (
      <div className="text-center display-4">
        <button
          onClick={() => {
            this.props.handleTangNumber();
          }}
          className="btn btn-success mx-2"
        >
          Tăng
        </button>
        {this.props.giaTri}
        <button className="btn btn-danger mx-2">Giảm</button>
      </div>
    );
  }
}
//* hàm đi từ app lên redux lấy thông tin dưới dạng props, state ở hàm này là state bự nhất ( root )

let mapStateToProps = (state) => {
  return {
    giaTri: state.NumberReducer.number,
    // * reducer lớn . reducer bé . key trong reducer bé muốn thay đổi
  };
};
// * dispatch ở đây là 1 cái hàm
let mapDispatchToProps = (dispatch) => {
  return {
    handleTangNumber: () => {
      dispatch({ type: "tang so luong" });
    },
  };
};
// ! type ở dispatch phải viết trùng với case bên reducer nhỏ
export default connect(mapStateToProps, mapDispatchToProps)(DemoMiniRedux);

//* đây là file js chính
