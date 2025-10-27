import React, { Component } from "react";
import { connect } from "react-redux/es/exports";
import DetailTicket from "./DetailTicket";
import RenderSeatList from "./RenderSeatList";
import "./css/BaiTapBookingTicket.css";
import Background from "./Background";
class MovieTheater extends Component {
  render() {
    return (
      <div className="layout">
        <div className="d-flex">
          <Background />
          <RenderSeatList />
          <DetailTicket />
        </div>
      </div>
    );
  }
}
export default connect()(MovieTheater);
