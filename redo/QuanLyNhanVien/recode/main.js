let listEmployee = [];
const listJSON = "listJSON";
const saveLocal = () => {
  let listEmployeeJson = JSON.stringify(listEmployee);
  localStorage.setItem(listJSON, listEmployeeJson);
};
let listEmployeeJson = localStorage.getItem(listJSON);
if (listEmployeeJson) {
  listEmployee = JSON.parse(listEmployeeJson);
  listEmployee = listEmployee.map((e) => {
    return new NhanVien(
      e.account,
      e.name,
      e.email,
      e.password,
      e.date,
      e.salary,
      e.position,
      e.workingTime
    );
  });
  render(listEmployee);
}
const checkLocation = (id, list) => {
  return list.findIndex((e) => {
    return e.account == id;
  });
};
let addEmployee = () => {
  let employee = getInfo();
  listEmployee.push(employee);
  render(listEmployee);
  saveLocal();
};
const removeEmployee = (index) => {
  listEmployee.splice(index, 1);
  render(listEmployee);
  saveLocal();
};
const editEmployee = (index) => {
  showInformationToForm(listEmployee[index]);
};
const updateEmployee = () => {
  let newInfo = getInfo();
  let index = checkLocation(newInfo.account, listEmployee);
  listEmployee[index] = newInfo;
  render(listEmployee);
  $("#myModal").modal("hide");
  saveLocal();
};
const searchEmployee = () => {
  let valueInput = document.getElementById("searchName").value;
  if (valueInput == "") {
    return render(listEmployee);
  }
  let userSearch = listEmployee.filter((value) => {
    return value.name.toUpperCase().includes(valueInput.toUpperCase());
  });
  render(userSearch);
};
