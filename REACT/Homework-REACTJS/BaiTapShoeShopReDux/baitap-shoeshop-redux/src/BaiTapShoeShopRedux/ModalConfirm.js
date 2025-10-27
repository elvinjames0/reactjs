import React, { Component } from "react";
import { Button, Modal } from "antd";

export default class ModalConfirm extends Component {
  render() {
    return (
      <Modal
        title="Bạn có muốn xoá sản phảm này???"
        visible={this.props.isOpenModal}
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Modal>
    );
  }
}
