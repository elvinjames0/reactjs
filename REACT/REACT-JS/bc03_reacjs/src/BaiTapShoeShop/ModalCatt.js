import React, { Component } from "react";
import { Button, Modal } from "antd";

export default class ModalCart extends Component {
  render() {
    return (
      <Modal
        title="Basic Modal"
        visible={this.props.isOpenModal}
        onOk={() => {}}
        onCancel={() => {}}
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Modal>
    );
  }
}
