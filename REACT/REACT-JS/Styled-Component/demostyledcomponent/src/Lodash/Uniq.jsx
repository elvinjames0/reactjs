import React from "react";
import _ from "lodash";
export default function Uniq() {
  //* loại bỏ các phần tử trùng nhau
  const arr = [
    { id: 1, name: "Thành" },
    { id: 1, name: "Thành" },
    { id: 1, name: "Thành" },
    { id: 1, name: "Thành" },
    { id: 1, name: "Thành" },
    { id: 2, name: "Huy" },
    { id: 3, name: "Nguyễn" },
  ];
  const arr2 = [1, 2, 3, 4, 5, 6, 1, 1, 1, 2, 3, 5, 8, 7, 6];
  console.log(_.uniqBy(arr, "id"));
  console.log(_.uniq(arr2));
  return <div>Uniq</div>;
}
