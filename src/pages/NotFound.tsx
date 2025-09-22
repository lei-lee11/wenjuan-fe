import React, { FC } from "react";
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";
import { HOME_PATH } from "../router";
const Register: FC = () => {
  const nav = useNavigate();
  return (
    <div>
      <Result
        status="404"
        title="404"
        subTitle="Sorry, the page you visited does not exist."
        extra={
          <Button type="primary" onClick={() => nav(HOME_PATH)}>
            返回首页
          </Button>
        }
      />
    </div>
  );
};
export default Register;
