import { combineReducers } from "redux";
import { NumberReducer } from "./NumberReducer";

export const RootReducerDemo = combineReducers({ NumberReducer });
// * key sẽ quản lý tới reducer => dùng key để lấy giá trị từ key trong initialState
// * đây là reducer lớn chứa các state nhỏ reducer nhỏ
