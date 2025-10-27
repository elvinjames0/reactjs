import {
  DeleteOutlined,
  EditOutlined,
  FileDoneOutlined,
} from "@ant-design/icons";
import { render } from "@testing-library/react";
import { Button, Tag, Tooltip } from "antd";
import { Link } from "react-router-dom";

export const tableCourse = [
  {
    title: "#",
    dataIndex: "i",
    key: "i",
  },
  {
    title: "Mã khoá học",
    dataIndex: "maKhoaHoc",
    key: "maKhoaHoc",
  },
  {
    title: "Tên khoá học",
    dataIndex: "tenKhoaHoc",
    key: "tenKhoaHoc",
  },
  {
    title: "Lượt xem",
    dataIndex: "luotXem",
    key: "luotXem",
  },
  {
    title: "Người tạo",
    key: "nguoiTao",
    dataIndex: "nguoiTao",
    render: (value) => value.hoTen,
  },

  {
    title: "Tuỳ chọn",
    key: "actions",
    dataIndex: "actions",
    render: (actions) => {
      return (
        <div className="space-x-1">
          <Tooltip placement="top" title={"Ghi danh"}>
            <Button type="outline" onClick={() => actions.onRegister()}>
              <FileDoneOutlined />
            </Button>
          </Tooltip>
          <Tooltip placement="top" title={"Chỉnh sửa"}>
            <Button type="outline" onClick={() => actions.onEdit()}>
              <EditOutlined />
            </Button>
          </Tooltip>
          <Tooltip placement="top" title={"Xoá"}>
            <Button type="outline" danger onClick={() => actions.onDelete()}>
              <DeleteOutlined />
            </Button>
          </Tooltip>
        </div>
      );
    },
  },
];
