import React, { FC } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { removeToken } from "../utils/user-token";
import useGetUserInfo from "../hooks/useGetUserInfo";
import { logoutReducer } from "../store/userReducer";
const UserInfo: FC = () => {
  const navigator = useNavigate();
  const dispatch = useDispatch();
  const { username, nickname } = useGetUserInfo();
  function logout() {
    dispatch(logoutReducer());
    removeToken();
    navigator("/login");
  }
  const UserInfo = (
    <div>
      <span style={{ color: "white" }}>
        <UserOutlined />
        {nickname}
      </span>
      <Button type="link" onClick={logout}>
        退出登录
      </Button>
    </div>
  );
  const Login = (
    <div>
      <Link to="/login">登录</Link>
    </div>
  );
  return <div>{username ? UserInfo : Login}</div>;
};
export default UserInfo;
