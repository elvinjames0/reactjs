import { DownOutlined } from "@ant-design/icons";
import { Avatar, Button, Image, Popover } from "antd";
import { Header } from "antd/lib/layout/layout";
import React from "react";

export default function HeaderLayout() {
  return (
    <div className="flex justify-end items-center h-12 bg-slate-700 shadow-md pd-2 pr-5 space-x-4 text-white">
      <div>Xin chào, Nhất</div>
      <Avatar src="https://joeschmoe.io/api/v1/random" />
      <Popover
        placement="bottomRight"
        title={"Thông tin"}
        content={
          <div className="space-y-1">
            <p>Cập nhật thông tin</p>
            <p>Đăng xuất</p>
          </div>
        }
        trigger="click"
      >
        <DownOutlined />
      </Popover>
    </div>
  );
}
