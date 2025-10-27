var employeeArr = [];
const employeeJSON = "employeeJSON";

// const saveLocalStorage = () => {
//   let employeeJson = JSON.stringify(employeeArr);
//   localStorage.setItem(employeeJSON, employeeJson);
// };
// const findLocation = (id, array) => {
//   return array.findIndex((item) => {
//     return item.account == id;
//   });
// };

document.getElementById("btnThemNV").addEventListener("click", function () {
  var employee = getInformation();
  employeeArr.push(employee);
  renderEmployeeList(employeeArr);
  // saveLocalStorage();
});
function removeEmployee(location) {
  employeeArr.splice(location, 1);
  renderEmployeeList(employeeArr);
  // saveLocalStorage();
}
