var createCounter = function (n) {
  let number = n;
  return function () {
    return number++;
  };
};
let result = createCounter(10);
console.log("result: ", result());
console.log("result: ", result());
console.log("result: ", result());
