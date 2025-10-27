import React, { Component } from "react";

export default class RenderListPhone extends Component {
  render() {
    return (
      <div className="row">
        {this.props.dataPhone.map((item, index) => {
          return (
            <div className="col-4 text-left">
              <img className="w-75" key={index} src={item.hinhAnh} alt="" />
              <h3>{item.tenSP}</h3>
              <button
                className="btn btn-warning"
                onClick={() => {
                  this.props.handleChangePhone(item.maSP);
                }}
              >
                Xem chi tiết
              </button>
            </div>
          );
        })}
      </div>
    );
  }
}
