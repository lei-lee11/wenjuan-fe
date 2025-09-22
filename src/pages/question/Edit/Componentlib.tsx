import React, { FC } from "react";
import { nanoid } from "nanoid";
import {
  componentConfGroup,
  ComponentInfoType,
} from "../../../components/QuestionComponents";
import { Typography } from "antd";
import { useDispatch } from "react-redux";
import { addComponent } from "../../../store/componentsReducer";
import styles from "./Componentlib.module.scss";
const { Title } = Typography;
const Componentlib: FC = () => {
  const dispatch = useDispatch();

  function genComponent(c: ComponentInfoType) {
    const { type, title, Component, defaultProps } = c;
    function handleClick() {
      dispatch(
        addComponent({ fe_id: nanoid(), title, type, props: defaultProps }),
      );
    }

    return (
      <div key={type} className={styles.wapper} onClick={handleClick}>
        <div className={styles.component}>
          <Component />
        </div>
      </div>
    );
  }
  return (
    <div>
      {componentConfGroup.map((group) => {
        const { groupId, groupName, components } = group;
        return (
          <div key={groupId}>
            <Title level={4}>{groupName}</Title>
            <div>
              {components.map((c) => {
                return genComponent(c);
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default Componentlib;
