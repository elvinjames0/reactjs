import _ from "lodash";
import React from "react";

export default function Compare() {
  const arr = [
    { id: 1, name: "Thành" },
    { id: 2, name: "Huy" },
    { id: 3, name: "Nguyễn" },
  ];
  const arr2 = [
    { id: 1, name: "Thành" },
    { id: 2, name: "HuY" },
    { id: 3, name: "Nguyễn" },
  ];
  console.log("result", _.isEqual(arr, arr2));

  // different
  console.log("resultdifferent", _.differenceWith(arr, arr2, _.isEqual));
  return <div>Compare</div>;
}
