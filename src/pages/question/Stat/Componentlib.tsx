import React, { FC } from "react";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { ComponentInfoType } from "../../../store/componentsReducer";
import { getComponentConfByType } from "../../../components/QuestionComponents";
import classNames from "classnames";
import styles from "./Componentlib.module.scss";

type PropsType = {
  selectedComponentId: string;
  setSelectedComponentId: (id: string) => void;
  setSelectedComponentType: (type: string) => void;
};
const Componentlib: FC<PropsType> = (props: PropsType) => {
  const { componentList } = useGetComponentInfo();
  const {
    selectedComponentId,
    setSelectedComponentId,
    setSelectedComponentType,
  } = props;
  function getComponent(c: ComponentInfoType) {
    const { type, props } = c;
    const componentConf = getComponentConfByType(type);
    if (!componentConf) return;
    const { Component } = componentConf;
    return <Component {...props} />;
  }
  function handleClick(e: React.MouseEvent, id: string, type: string) {
    e.stopPropagation();
    setSelectedComponentId(id);
    setSelectedComponentType(type);
  }
  return (
    <div className={styles.container}>
      {componentList.map((c) => {
        const { fe_id, type } = c;
        const wrapperDefaultClassName = styles.wrapper;
        const wrapperSelectedClassName = styles.selected;
        const wrapperClassName = classNames({
          [wrapperDefaultClassName]: true,
          [wrapperSelectedClassName]: c.fe_id === selectedComponentId,
        });
        return (
          <div
            className={wrapperClassName}
            key={c.fe_id}
            onClick={(e) => handleClick(e, fe_id, type)}
          >
            <div className={styles.component}>{getComponent(c)}</div>
          </div>
        );
      })}
    </div>
  );
};
export default Componentlib;
