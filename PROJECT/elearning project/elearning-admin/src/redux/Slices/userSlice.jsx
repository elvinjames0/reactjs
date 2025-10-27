import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {},
  search: null,
  searchCourse: null,
};

const userSlice = createSlice({
  name: "user_slice",
  initialState,
  reducers: {
    demo: (state, { type, payload }) => {
      state.user = payload;
    },
    handleSearch: (state, { payload }) => {
      let inputValue = document.getElementById("search_user").value;
      let userSearch = payload.filter((user) => {
        return user.hoTen.toUpperCase().includes(inputValue.toUpperCase());
      });
      state.search = userSearch;
    },
    handleSearchCourse: (state, { payload }) => {
      let inputValue = document.getElementById("search_course").value;
      let searchCourse = payload.filter((user) => {
        return user.tenKhoaHoc.toUpperCase().includes(inputValue.toUpperCase());
      });
      state.searchCourse = searchCourse;
    },
  },
});

export const { demo, handleSearch, handleSearchCourse } = userSlice.actions;
export default userSlice.reducer;
