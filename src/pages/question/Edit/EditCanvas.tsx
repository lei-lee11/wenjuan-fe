import React, { FC } from "react";
import styles from "./EditCanvas.module.scss";
import { useDispatch } from "react-redux";
import classNames from "classnames";
import { changeSelectedId } from "../../../store/componentsReducer/index";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { ComponentInfoType } from "../../../store/componentsReducer/index";
import useBindCanvasKeyPress from "../../../hooks/useBindCanvasKeyPress";
import { getComponentConfByType } from "../../../components/QuestionComponents";

const EditCanvas: FC = () => {
  const { componentList, selectedId } = useGetComponentInfo();
  const dispatch = useDispatch();
  function getComponent(c: ComponentInfoType) {
    const { type, props } = c;
    const componentConf = getComponentConfByType(type);
    if (!componentConf) return null;
    const { Component } = componentConf;
    return <Component {...props} />;
  }
  function handleClick(e: React.MouseEvent, id: string) {
    e.stopPropagation();
    dispatch(changeSelectedId(id));
  }
  useBindCanvasKeyPress();

  return (
    <div className={styles.canvas}>
      {componentList
        .filter((c) => {
          return !c.isHidden;
        })
        .map((c) => {
          const { fe_id, isLocked } = c;
          //选中样式拼接
          const wapperDefaultClassName = styles["component-wapper"];
          const wapperSelectedClassName = styles.selected;
          const lockSelectedClassName = styles.lock;
          const wapperClassName = classNames({
            [wapperDefaultClassName]: true,
            [wapperSelectedClassName]: fe_id === selectedId,
            [lockSelectedClassName]: isLocked,
          });
          return (
            <div
              key={fe_id}
              className={wapperClassName}
              onClick={(e) => handleClick(e, fe_id)}
            >
              <div className={styles.component}>{getComponent(c)}</div>
            </div>
          );
        })}
      {/* <div className={styles['component-wapper']}> 
      <div className={styles.component}>
        <QuestionTitle/>
      </div>
      
    </div>
    <div className={styles['component-wapper']}>
      <div className={styles.component}>
        <QuestionInput/>
      </div>
    </div> */}
    </div>
  );
};
export default EditCanvas;
