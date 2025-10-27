import {
  BOOKING_TICKET,
  CANCEL_TICKET,
  COMFIRM_TICKET,
  CONFIRM_TICKET,
  SELECT_SEAT,
} from "../constants/constant";
import { SeatData } from "../SeatData";
let initialState = {
  SeatData: SeatData,
  selectedSeat: [],
};

export const movieTheaterReducer = (
  state = initialState,
  { type, payload }
) => {
  switch (type) {
    case SELECT_SEAT: {
      let cloneSelectedSeat = [...state.selectedSeat];
      let index = cloneSelectedSeat.findIndex((item) => {
        return item.soGhe == payload.seat.soGhe;
      });
      let newPayload = { ...payload.seat, reserved: false };
      if (index === -1) {
        cloneSelectedSeat.push(newPayload);
      } else {
        cloneSelectedSeat.splice(index, 1);
      }
      payload.seat.reserved = !payload.seat.reserved;
      state.selectedSeat = cloneSelectedSeat;
      let json = JSON.stringify(state);
      return { ...JSON.parse(json) };
    }
    case CANCEL_TICKET: {
      let cloneSelectedSeat = [...state.selectedSeat];
      let a = document.getElementById(payload.soGhe);
      a.className = "ghe";
      let index = cloneSelectedSeat.findIndex((item) => {
        return item.soGhe == payload.soGhe;
      });
      cloneSelectedSeat.splice(index, 1);
      state.selectedSeat = cloneSelectedSeat;
      let json = JSON.stringify(state);
      state = JSON.parse(json);
      return { ...state };
    }
    case CONFIRM_TICKET: {
      if (payload.length > 0) {
        payload.forEach((seat) => {
          let a = document.getElementById(seat.soGhe);
          a.className = "gheDuocChon";
          seat.daDat = true;
        });
      }
      let json = JSON.stringify(state);
      state = JSON.parse(json);
      return { ...state };
    }
    default:
      return state;
  }
};
