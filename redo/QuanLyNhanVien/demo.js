class NhanVien {
  constructor(
    _account,
    _name,
    _email,
    _password,
    _date,
    _salary,
    _position,
    _workingTime
  ) {
    this.account = _account;
    this.name = _name;
    this.email = _email;
    this.password = _password;
    this.date = _date;
    this.salary = _salary;
    this.position = _position;
    this.workingTime = _workingTime;
  }
}
let nv1 = new NhanVien(
  1,
  "thành",
  "thanh@gmail.com",
  "123",
  "23-02-2002",
  10000,
  "nv",
  19
);
