import React from "react";
import { Button, Checkbox, Form, Input, message } from "antd";
import { userServices } from "../../../services/userServices";
import { localStorageServices } from "../../../services/LocalStorageServices";
import { useHistory } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserInforAction } from "../../../redux/action/userAction";
export default function FormLogin() {
  let dispatch = useDispatch();
  let history = useHistory();
  const onFinish = (values) => {
    userServices
      .postDangNhap(values)
      .then((res) => {
        localStorageServices.setUserInfor(res.data.content);
        dispatch(setUserInforAction(res.data.content));
        message.success("Đăng nhập thành công");
        setTimeout(() => {
          history.push("/");
        }, 2000);
      })
      .catch((err) => {
        message.error(err.response.data.content);
      });
  };
  const onFinishFailed = (errorInfo) => {};

  return (
    <Form
      layout="vertical"
      name="basic"
      initialValues={{
        remember: true,
      }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Form.Item
        label="Username"
        name="taiKhoan"
        rules={[
          {
            required: true,
            message: "Please input your username!",
          },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Password"
        name="matKhau"
        rules={[
          {
            required: true,
            message: "Please input your password!",
          },
        ]}
      >
        <Input.Password />
      </Form.Item>
      <div className=" text-center">
        <Button className=" bg-blue-500 text-white" htmlType="submit">
          Đăng nhập
        </Button>
      </div>
    </Form>
  );
}
//TODO nhớ đổi lại key taiKhoan matKhau
