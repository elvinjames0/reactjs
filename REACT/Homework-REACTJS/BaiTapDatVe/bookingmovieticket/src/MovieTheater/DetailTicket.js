import React, { Component } from "react";
import { connect } from "react-redux/es/exports";
import {
  BOOKING_TICKET,
  CANCEL_TICKET,
  CONFIRM_TICKET,
} from "./constants/constant";
class DetailTicket extends Component {
  render() {
    return (
      <div className="col-6 ms-2 item1">
        <h2>Danh sách ghế bạn chọn</h2>
        <div className="col-3 ms-5">
          <div className="d-flex">
            <div
              className="detailSeat "
              style={{ backgroundColor: "#fea500" }}
            ></div>
            <p>Ghế đã đặt</p>
          </div>
          <div className="d-flex">
            <div
              className="detailSeat"
              style={{ backgroundColor: "#6dee6d" }}
            ></div>
            <p>Ghế đang chọn</p>
          </div>
          <div className="d-flex">
            <div
              className="detailSeat"
              style={{ backgroundColor: "#efefef" }}
            ></div>
            <p>Ghế chưa đặt</p>
          </div>
        </div>
        <table class="table table-bordered border-danger text-white fw-bold">
          <thead style={{ fontSize: "25px" }}>
            <td>Số ghế</td>
            <td>Giá</td>
            <td>Hủy</td>
          </thead>
          <tbody>
            {this.props.selectedSeat.map((item) => {
              return (
                <tr>
                  <td>{item.soGhe}</td>
                  <td>{item.gia} vnđ</td>
                  <td>
                    <button
                      onClick={() => {
                        this.props.handleCancelTicket(item);
                      }}
                      className="btn btn-danger rounded"
                    >
                      X
                    </button>
                  </td>
                </tr>
              );
            })}
            <tr>
              <td>Tổng tiền</td>
              <td>
                {this.props.selectedSeat.reduce((total, e) => {
                  return total + e.gia;
                }, 0)}
                {"  "}
                vnđ
              </td>
            </tr>
          </tbody>
        </table>
        <button
          onClick={() => {
            this.props.handleConfirmTicket(this.props.selectedSeat);
          }}
          className="btn btn-info"
        >
          Đặt vé
        </button>
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    selectedSeat: state.movieTheaterReducer.selectedSeat,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    handleCancelTicket: (seat) => {
      dispatch({
        type: CANCEL_TICKET,
        payload: seat,
      });
    },
    handleConfirmTicket: (seat) => {
      dispatch({
        type: CONFIRM_TICKET,
        payload: seat,
      });
    },
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(DetailTicket);
