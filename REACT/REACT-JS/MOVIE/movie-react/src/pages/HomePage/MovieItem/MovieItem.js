import { Card } from "antd";
import React from "react";
import moment from "moment";
import { NavLink } from "react-router-dom";

const { Meta } = Card;
// ! hoặc tròn là return nên nhớ đổi lại hoặc nhọn
const MovieItem = ({ item }) => {
  return (
    <Card
      hoverable
      style={{ width: "100%" }}
      cover={<img alt="example" src={item.hinhAnh} />}
    >
      <Meta
        title={item.tenPhim}
        description={
          <span className=" text-red-600 text-lg font-medium">
            {moment(item.ngayKhoiChieu).format("DD/MM/YYYY")}
          </span>
        }
      />
      <NavLink
        to={`detail/${item.maPhim}`}
        className="bg-red-600 px-5 py-2 rounded text-white mt-5 inline-block hover:text-yellow"
      >
        Xem chi tiết
      </NavLink>
    </Card>
  );
};
export default MovieItem;
