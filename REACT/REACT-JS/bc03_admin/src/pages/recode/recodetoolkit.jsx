import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  number: 5,
};
const reCode = createSlice({
  name: "recode",
  initialState,
  reducers: {
    tangSoLuong: (state, { payload }) => {
      state.number += payload;
    },
    giamSoLuong: (state, { payload }) => {
      state.number -= payload;
    },
  },
});
export default reCode.reducer;
export const { tangSoLuong, giamSoLuong } = reCode.actions;
