import React from "react";
import _ from "lodash";
export const SizeSort = () => {
  // size
  const arr = [
    { id: 1, name: "Thành" },
    { id: 2, name: "Huy" },
    { id: 3, name: "Nguyễn" },
  ];
  console.log("arr: ", _.size(arr));
  const object = { id: 1, name: "Thành" };
  console.log("object: ", _.size(object));
  //sortBy
  const arr1 = [
    { id: 1, name: "Thành", price: "100" },
    { id: 2, name: "Huy", price: "500" },
    { id: 3, name: "Nguyễn", price: "200" },
    { id: 6, name: "Nguyễn", price: "500" },
    { id: 9, name: "Nguyễn", price: "000" },
    { id: 4, name: "A", price: "600" },
    { id: 5, name: "Z", price: "400" },
  ];
  const resultSortBy = _.sortBy(arr1, [(e) => e.name]);
  console.log("resultSortBy: ", resultSortBy);
  const result = _.sortBy(arr1, ["price"]);
  console.log("result: ", result);

  return <div>SizeSort</div>;
};
