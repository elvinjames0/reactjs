import React from "react";
import _ from "lodash";
export default function FirstLast() {
  // lấy phần tử đầu hoặc cuối trong mảng
  const arr1 = [
    { id: 1, name: "Huy" },
    { id: 2, name: "Thành" },
    { id: 3, name: "Nguyễn" },
  ];
  let firstObject = _.first(arr1);

  console.log("firstObject: ", firstObject);
  let lastObject = _.last(arr1);
  console.log("lastObject: ", lastObject);
  //!
  const arr2 = [
    ["huy", "1"],
    ["thành", "2"],
  ];
  let [name, id] = _.first(arr2);
  let [name2, id2] = _.last(arr2);

  return (
    <div>
      Tên : {name} id : {id}
      <br />
      Tên : {name2} id : {id2}
    </div>
  );
}
