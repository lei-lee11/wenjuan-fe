import React, { FC } from "react";
import QuestionCard from "../../components/QuestionCard";
import styles from "./List.module.scss";
import ListSearch from "../../components/ListSearch";
import { Typography, Spin } from "antd";
import useLoadQuestionListData from "../../hooks/useLoadQuestionListData";
import ListPage from "../../components/ListPage";
const { Title } = Typography;
const Star: FC = () => {
  const { data = {}, loading } = useLoadQuestionListData({ isStar: true });
  const { list = [], total } = data;
  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>星标问卷</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.content}>
        <div style={{ textAlign: "center" }}>
          {loading && <Spin size="large" />}
        </div>
        {!loading &&
          list.length > 0 &&
          list.map((ques: any) => {
            return <QuestionCard key={ques._id} {...ques} />;
          })}
      </div>
      <div className={styles.footer}>
        <ListPage total={total} />
      </div>
    </>
  );
};
export default Star;
