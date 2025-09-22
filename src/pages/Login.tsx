import React, { FC } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Space, Form, Input } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { loginService } from "../services/user";
import { useRequest } from "ahooks";
import { REGISTER_PATH } from "../router";
import { setToken } from "../utils/user-token";
import styles from "./Login.module.scss";
const Login: FC = () => {
  const navigator = useNavigate();
  const { run: login } = useRequest(
    async (values) => {
      const { username, password } = values;
      const data = await loginService(username, password);
      return data;
    },
    {
      manual: true,
      onSuccess(result) {
        const { token = "" } = result;
        setToken(token);
        navigator("/");
      },
    },
  );
  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
    login(values);
  };
  return (
    <div className={styles.container}>
      <Space className={styles.form}>
        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <h1>Login</h1>
          <Form.Item
            name="username"
            rules={[
              { required: true, message: "请输入用户名" },
              {
                type: "string",
                min: 6,
                max: 20,
                message: "字符长度在6-20之间",
              },
              {
                pattern: /^[a-zA-Z0-9_]+$/,
                message: "用户名只能包含字母、数字、下划线",
              },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input prefix={<LockOutlined />} placeholder="请输入密码" />
          </Form.Item>
          <Form.Item>
            <Button block type="primary" htmlType="submit">
              Log in
            </Button>
            or <a href={REGISTER_PATH}>Register now!</a>
          </Form.Item>
        </Form>
      </Space>
    </div>
  );
};
export default Login;
