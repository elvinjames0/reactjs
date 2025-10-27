import _ from "lodash";
import React from "react";

export const Fill = () => {
  //* thay thế các phần tử trong mảng
  //*   start , end -1
  const arr = [
    { id: 1, name: "Thành" },
    { id: 2, name: "Huy" },
    { id: 3, name: "Nguyễn" },
  ];
  let a = _.fill(arr, { id: 5, name: "Yasuo" });
  console.log("a: ", a);
  let b = _.fill(arr, { id: 5, name: "Yasuo" }, 0, 1);
  console.log("b: ", b);
  return <div></div>;
};
