import _ from "lodash";
import React from "react";
export const Includes = () => {
  const arr = [
    { id: 1, name: "Thành" },
    { id: 2, name: "Huy" },
    { id: 3, name: "Nguyễn" },
  ];
  console.log(_.includes(arr[1], "Huy"));
  return <div>Includes</div>;
};
