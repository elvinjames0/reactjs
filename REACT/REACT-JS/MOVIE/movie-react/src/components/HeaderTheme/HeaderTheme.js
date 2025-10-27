import React from "react";
import { NavLink } from "react-router-dom";
import HomePage from "../../pages/HomePage/HomePage";
import UserNav from "./UserNav";

export default function HeaderTheme() {
  return (
    <div className=" h-20 w-full flex items-center justify-between shadow-lg px-20">
      <NavLink to="/">
        <span className="text-3xl text-red-500">LOGO</span>
      </NavLink>
      <div className=" space-x-2 font-medium text-gray-600">
        <span>Tin tức</span>
        <span>Cụm rạp</span>
        <span>Lịch chiếu</span>
      </div>
      <UserNav />
    </div>
  );
}
