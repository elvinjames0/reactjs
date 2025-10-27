import React, { Component } from "react";
import { connect } from "react-redux/es/exports";
import { SELECT_SEAT, UN_SELECT_SEAT } from "./constants/constant";
class RenderSeatList extends Component {
  render() {
    return (
      <div className="col-6 item">
        <div>
          <h2 style={{ color: "white", marginRight: "125px" }}>Màn hình</h2>
          <div className="screen"></div>
        </div>
        {this.props.SeatData.map((item) => {
          return (
            <div className="row">
              <div className="col-tuLam mt-2">{item.hang}</div>
              <div className="col-8 d-flex">
                {item.hang == "" &&
                  item.danhSachGhe.map((seat) => {
                    return <div className="firstRow"> {seat.soGhe}</div>;
                  })}
                {item.hang !== "" &&
                  item.danhSachGhe.map((seat, position) => {
                    if (seat.daDat == true) {
                      return (
                        <div id={seat.soGhe} className="gheDuocChon">
                          {seat.soGhe}
                        </div>
                      );
                    }
                    if (seat.reserved == true) {
                      return (
                        <div
                          onClick={() => {
                            this.props.handleSelectSeat(seat, position);
                          }}
                          id={seat.soGhe}
                          className="gheDangChon"
                        >
                          {seat.soGhe}
                        </div>
                      );
                    }
                    if (seat.daDat == false) {
                      return (
                        <div
                          onClick={() => {
                            this.props.handleSelectSeat(seat, position);
                          }}
                          id={seat.soGhe}
                          className="ghe"
                        >
                          {seat.soGhe}
                        </div>
                      );
                    }

                    if (seat.reserved == false) {
                      return (
                        <div
                          onClick={() => {
                            this.props.handleSelectSeat(seat, position);
                          }}
                          id={seat.soGhe}
                          className="ghe"
                        >
                          {seat.soGhe}
                        </div>
                      );
                    }
                  })}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    SeatData: state.movieTheaterReducer.SeatData,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    handleSelectSeat: (seat, position) => {
      dispatch({
        type: SELECT_SEAT,
        payload: { seat, position },
      });
    },
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(RenderSeatList);
