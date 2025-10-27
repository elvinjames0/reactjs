import { localStorageServices } from "../../services/LocalStorageServices";
import { SET_USER_INFOR } from "../constants/constants";

let initialState = {
  userInfor: localStorageServices.getUserInfor(),
  // không nên để rỗng truthy falsy
};
// tải lại trang , redux mất nên quay lại null nên đem localstorage sử dụng ở đây
export const userReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case SET_USER_INFOR: {
      state.userInfor = payload;
      return { ...state };
    }
    default:
      return state;
  }
};
