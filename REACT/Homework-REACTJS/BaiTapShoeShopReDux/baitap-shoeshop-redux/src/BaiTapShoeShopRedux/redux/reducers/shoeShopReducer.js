import { dataShoeShop } from "../../dataShoeShope";
import {
  ADD_TO_CARD,
  XOA_SAN_PHAM,
  TANG_GIAM_SANPHAM,
} from "../constants/constant";

let initialState = {
  productList: dataShoeShop,
  gioHang: [],
};

export const shoeShopReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ADD_TO_CARD: {
      let cloneGioiHang = [...state.gioHang];
      let index = cloneGioiHang.findIndex((item) => {
        return item.id == payload.id;
      });
      if (index == -1) {
        let newSanPham = { ...payload, soLuong: 1 };
        cloneGioiHang.push(newSanPham);
      } else {
        cloneGioiHang[index].soLuong++;
      }
      state.gioHang = cloneGioiHang;
      let dataJson = JSON.stringify(state);
      state = JSON.parse(dataJson);
      return { ...state };
    }

    case XOA_SAN_PHAM: {
      let cloneGioiHang = [...state.gioHang];
      let index = cloneGioiHang.findIndex((item) => {
        return item.id == payload;
      });
      if (index !== -1) {
        cloneGioiHang.splice(index, 1);
      }
      state.gioHang = cloneGioiHang;
      return { ...state };
    }
    case TANG_GIAM_SANPHAM: {
      let cloneGioiHang = [...state.gioHang];
      let index = cloneGioiHang.findIndex((item) => {
        return item.id == payload.id;
      });
      if (index !== -1) {
        cloneGioiHang[index].soLuong += payload.giaTri;
        state.gioHang = cloneGioiHang;
      }
      if (cloneGioiHang[index].soLuong == 0) {
        cloneGioiHang.splice(index, 1);
        state.gioHang = cloneGioiHang;
      }
      return { ...state };
    }
    default:
      return state;
  }
};
