const getInformation = () => {
  let account = document.getElementById("tknv").value;
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let date = document.getElementById("datepicker").value;
  let baseSalary = document.getElementById("luongCB").value * 1;
  let position = document.getElementById("chucvu").value * 1;
  let workingTime = document.getElementById("gioLam").value * 1;
  return new STUDENT(
    account,
    name,
    email,
    password,
    date,
    baseSalary,
    position,
    workingTime
  );
};
const renderEmployeeList = (list) => {
  var contentHTML = "";
  return list.forEach(function (e, i) {
    contentHTML += /*html*/ `<tr>
  <td>${e.account}</td>
  <td>${e.name}</td>
  <td>${e.email}</td>
  <td>${e.date}</td>
  <td>${e.EmpPosition()}</td>
  <td>${e.grossSalary()}</td>
  <td>${e.goodEmp()}</td>
  <td>
  <button onclick="editEmployee('${i}')" class="btn btn-success">Edit</button>
  <button onclick="removeEmployee('${i}')" class="btn btn-danger">Delete</button>
  </td>
  </tr>`;
    document.getElementById("tableDanhSach").innerHTML = contentHTML;
  });
};
