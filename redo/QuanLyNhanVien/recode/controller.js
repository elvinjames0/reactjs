const getInfo = () => {
  let account = document.getElementById("tknv").value;
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let date = document.getElementById("datepicker").value;
  let salary = document.getElementById("luongCB").value;
  let position = document.getElementById("chucvu").value;
  let workingTime = document.getElementById("gioLam").value;
  return new NhanVien(
    account,
    name,
    email,
    password,
    date,
    salary,
    position,
    workingTime
  );
};
const render = (list) => {
  let contentHTML = "";
  list.forEach((e, i) => {
    let content = /*html*/ `
    <tr>
    <td>${e.account}</td>
    <td>${e.name}</td>
    <td>${e.email}</td>
    <td>${e.date}</td>
    <td>${e.positionInterface()}</td>
    <td>${e.gross()}</td>
    <td>${e.timeWorking()}</td>
    <td>
    <button class="btn btn-success" onclick="editEmployee('${i}')" >Sửa</button>
     <button class="btn btn-danger" onclick="removeEmployee('${i}')">Xóa</button>
    </td>
    </tr>
    `;
    contentHTML += content;
  });
  document.getElementById("tableDanhSach").innerHTML = contentHTML;
};
const renderr = (list) => {
  let contentHTML = "";
  for (let i = 0; i < list.length; i++) {
    let e = list[i];
    let content = /*html*/ `
     <tr>
    <td>${e.account}</td>
    <td>${e.name}</td>
    <td>${e.email}</td>
    <td>${e.date}</td>
    <td>${e.position}</td>
    <td>${e.gross()}</td>
    <td>${e.timeWorking()}</td>
    <td>
    <button class="btn btn-success">Sửa</button>
    <button class="btn btn-danger">Xóa</button>
    </td>
    </tr>
    `;
    contentHTML += content;
  }
  document.getElementById("tableDanhSach").innerHTML = contentHTML;
};
function showInformationToForm(nv) {
  document.getElementById("tknv").value = nv.account;
  document.getElementById("name").value = nv.name;
  document.getElementById("email").value = nv.email;
  document.getElementById("password").value = nv.password;
  document.getElementById("datepicker").value = nv.date;
  document.getElementById("luongCB").value = nv.salary;
  document.getElementById("chucvu").value = nv.position;
  document.getElementById("gioLam").value = nv.workingTime;
  $("#myModal").modal("show");
}
