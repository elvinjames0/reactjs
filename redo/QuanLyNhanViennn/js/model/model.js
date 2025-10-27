class STUDENT {
  constructor(
    _account,
    _name,
    _email,
    _password,
    _date,
    _baseSalary,
    _position,
    _workingTime
  ) {
    this.account = _account;
    this.name = _name;
    this.email = _email;
    this.password = _password;
    this.date = _date;
    this.baseSalary = _baseSalary;
    this.position = _position;
    this.workingTime = _workingTime;
    this.EmpPosition = () => {
      if (this.position == 0) {
        return "Giam Doc";
      } else if (this.position == 1) {
        return "Truong Phong";
      } else {
        return "Nhan vien";
      }
    };
    this.grossSalary = () => {
      if (this.position == 0) {
        return this.baseSalary * 3;
      } else if (this.position == 1) {
        return this.baseSalary * 2;
      } else {
        return this.baseSalary;
      }
    };
    this.goodEmp = () => {
      if (this.workingTime >= 192) {
        return "nhan vien xuat sac";
      } else if (this.workingTime >= 176) {
        return "nhan vien kha";
      } else {
        return "nhan vien trung binh";
      }
    };
  }
}
