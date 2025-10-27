import React from "react";
import _ from "lodash";
export const JoinDemo = () => {
  // Join
  const arr = ["Thành", "Huy", "Nguyễn"];
  //es6
  let a = arr.join("-");
  console.log("a: ", a);
  //lodash
  let b = _.join(arr, "♥");
  console.log("b: ", b);
  // find return về phần tử đó
  const list = [
    { id: 1, name: "Huy" },
    { id: 2, name: "Thành" },
  ];
  //es6
  const result = list.find((item) => {
    return item.id == 1;
  });
  console.log("result: ", result);
  //lodash
  const find = _.find(list, (e) => e.name == "Huy");
  console.log("find: ", find);
  return <div>JoinDemo</div>;
};
