import React, { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { LIST_PATH } from "../router/index";
import styles from "./Home.module.scss";

const Home: FC = () => {
  const { Title, Paragraph } = Typography;
  const navigate = useNavigate();
  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <Title>问卷调查|在线投票</Title>
        <Paragraph>已累计创建问卷1000份</Paragraph>
      </div>
      <div>
        <Button type="primary" onClick={() => navigate(LIST_PATH)}>
          开始使用
        </Button>
      </div>
    </div>
  );
};
export default Home;
