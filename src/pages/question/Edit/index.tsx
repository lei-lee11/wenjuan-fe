import React, { FC } from "react";
import styles from "./index.module.scss";
import { useDispatch } from "react-redux";
import useGetPageInfo from "../../../hooks/useGetPageInfo";
import { useTitle } from "ahooks";
import { changeSelectedId } from "../../../store/componentsReducer";
import useLoadQuestionData from "../../../hooks/useLoadQuestionData";
import EditCanvas from "./EditCanvas";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import EditHeader from "./EditHeader";
const Edit: FC = () => {
  const { title } = useGetPageInfo();
  useTitle(`编辑问卷-${title}`);
  useLoadQuestionData();
  const dispatch = useDispatch();
  function clearSelected() {
    dispatch(changeSelectedId(""));
  }
  return (
    <div className={styles.container}>
      <EditHeader />
      <div className={styles["content-wapper"]}>
        <div className={styles.content}>
          <div className={styles.left}>
            <LeftPanel />
          </div>
          <div className={styles.main} onClick={clearSelected}>
            <div className={styles["canvas-wapper"]}>
              <EditCanvas />
            </div>
          </div>
          <div className={styles.right}>
            <RightPanel />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Edit;
