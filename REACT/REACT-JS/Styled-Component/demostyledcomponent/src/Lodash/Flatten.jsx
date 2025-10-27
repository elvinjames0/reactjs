import React from "react";
import _ from "lodash";
export const Flatten = () => {
  const arr = [[1, [2, [3, [4]]], 5]];
  console.log("arr: ", _.flatten(arr));
  console.log("arr2: ", _.flattenDeep(arr));

  return <div>Flatten</div>;
};
