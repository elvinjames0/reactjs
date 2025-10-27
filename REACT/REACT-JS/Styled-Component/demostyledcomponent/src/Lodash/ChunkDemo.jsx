import _ from "lodash";
import React from "react";

export const ChunkDemo = () => {
  // chia mảng lớn thành nhiều mảng nhỏ
  const arr = [
    { id: 1, name: "Thành" },
    { id: 2, name: "Huy" },
    { id: 3, name: "Nguyễn" },
  ];
  const result = _.chunk(arr, 1);
  console.log("result: ", result);
  return <div>ChunkDemo</div>;
};
