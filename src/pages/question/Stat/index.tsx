import React, { FC, useState } from "react";
import useLoadQuestionData from "../../../hooks/useLoadQuestionData";
import { useNavigate } from "react-router-dom";
import { useTitle } from "ahooks";
import useGetPageInfo from "../../../hooks/useGetPageInfo";
import { Spin, Result, Button } from "antd";
import StatHeader from "./StatHeader";
import Componentlib from "./Componentlib";
import styles from "./index.module.scss";
import PageStat from "./PageStat";
import ChartStat from "./ChartStat";
const Stat: FC = () => {
  const nav = useNavigate();
  const { loading } = useLoadQuestionData();
  const { isPublished, title } = useGetPageInfo();
  //状态提升 selectecId
  const [selectedComponentId, setSelectedComponentId] = useState("");
  const [selectedComponentType, setSelectedComponentType] = useState("");

  useTitle(`问卷统计-${title}`);
  const LoadingElem = (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <Spin />
    </div>
  );

  function genContentElem() {
    if (!isPublished)
      return (
        <div>
          <Result
            status="warning"
            title="该页面尚未发布"
            extra={
              <Button type="primary" onClick={() => nav(-1)}>
                返回
              </Button>
            }
          />
        </div>
      );
    return (
      <>
        <div className={styles.left}>
          <Componentlib
            selectedComponentId={selectedComponentId}
            setSelectedComponentId={setSelectedComponentId}
            setSelectedComponentType={setSelectedComponentType}
          />
        </div>
        <div className={styles.main}>
          <PageStat
            selectedComponentId={selectedComponentId}
            setSelectedComponentId={setSelectedComponentId}
            setSelectedComponentType={setSelectedComponentType}
          />
        </div>
        <div className={styles.right}>
          <ChartStat
            selectedComponentId={selectedComponentId}
            selectedComponentType={selectedComponentType}
          />
        </div>
      </>
    );
  }

  return (
    <div className={styles.container}>
      <StatHeader />
      <div className={styles["container-wrapper"]}>
        {loading && LoadingElem}
        {!loading && <div className={styles.content}> {genContentElem()}</div>}
      </div>
    </div>
  );
};
export default Stat;
