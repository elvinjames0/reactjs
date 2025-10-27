import _ from "lodash";
import React from "react";

export const End = () => {
  //* có thể tùy chọn các thuộc tính cho obj mới đc lấy từ object gốc
  const person = { id: 1, name: "Thành", sex: "male" };
  const person2 = _.pick(person, ["id", "sex"]);
  console.log("person2: ", person2);
  //*
  const users = {
    barney: { age: 36, active: false },
    fred: { age: 40, active: true },
    pebbles: { age: 18, active: false },
  };
  console.log("demo", _.findKey(users, { age: 36, active: false }));
  console.log(
    "demo",
    _.findKey(users, (e) => {
      return e.age == 18;
    })
  );
  console.log("demoooo", _.findKey(users, "active"));
  console.log("demooooooo", _.findKey(users, ["active", true]));

  return <div>End</div>;
};
