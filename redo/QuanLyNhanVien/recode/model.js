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
    this.positionInterface = () => {
      if (this.position == "Giám đốc") {
        return "Giám đốc";
      } else if (this.position == "Trưởng phòng") {
        return "Trưởng phòng";
      } else {
        return "Nhân viên";
      }
    };
    this.timeWorking = () => {
      if (this.workingTime >= 192) {
        return "nhân viên xuất sắc";
      } else if (this.workingTime >= 176) {
        return "nhân viên giỏi";
      } else if (this.workingTime >= 160) {
        return "nhân viên khá";
      } else {
        return "nhân viên trung bình";
      }
    };
    this.gross = () => {
      if (this.position == "Giám đốc") {
        return this.salary * 3;
      } else if (this.position == "Trưởng phòng") {
        return this.salary * 2;
      } else {
        return this.salary;
      }
    };
  }
}
