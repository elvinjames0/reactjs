import React from "react";
import { useDispatch, useSelector } from "react-redux/es/exports";
import { setUserInforAction } from "../../redux/action/userAction";
import { localStorageServices } from "../../services/LocalStorageServices";
export default function UserNav() {
  let userInfor = useSelector((state) => {
    return state.userReducer.userInfor;
  });
  let dispatch = useDispatch();
  let handleLogOut = () => {
    localStorageServices.removeUserInfor();
    window.location.href = "/login";
    //window tải lại trang của javascript
  };
  return (
    <div>
      {userInfor ? (
        <div>
          <span>{userInfor.hoTen}</span>
          <button
            onClick={handleLogOut}
            className=" border-gray-700 px-5 py-2 rounded text-white bg-red-500"
          >
            Đăng xuất
          </button>
        </div>
      ) : (
        <div>
          <button className=" border-blue-700 border-2 px-4 py-2 rounded text-white bg-blue-700">
            Đăng nhập
          </button>
          <button className=" border-yellow-700 border-2 px-4 py-2 rounded text-white bg-red-500">
            Đăng kí
          </button>
        </div>
      )}
    </div>
  );
}
