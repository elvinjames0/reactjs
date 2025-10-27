import React, { Component } from "react";
import ChangeInfor from "./ChangeInfor";
import dataPhone from "./DataPhoneList.json";
import RenderListPhone from "./RenderListPhone";
export default class BaiTapPhoneList extends Component {
  state = {
    maSP: 1,
    tenSP: "",
    manHinh: "",
    heDieuHanh: "",
    cameraTruoc: "",
    cameraSau: "",
    ram: "",
    rom: "",
    giaBan: 0,
    hinhAnh: "",
  };
  handleChangePhone = (id) => {
    let index = dataPhone.findIndex((phone) => {
      return phone.maSP == id;
    });
    let newPhone = dataPhone[index];
    this.setState({
      tenSP: newPhone.tenSP,
      manHinh: newPhone.manHinh,
      heDieuHanh: newPhone.heDieuHanh,
      cameraTruoc: newPhone.cameraTruoc,
      cameraSau: newPhone.cameraSau,
      ram: newPhone.ram,
      rom: newPhone.rom,
      giaBan: newPhone.giaBan,
      hinhAnh: newPhone.hinhAnh,
    });
  };

  render() {
    return (
      <div>
        <div className="container">
          <RenderListPhone
            dataPhone={dataPhone}
            handleChangePhone={this.handleChangePhone}
          />
          <ChangeInfor />
        </div>
      </div>
    );
  }
}
