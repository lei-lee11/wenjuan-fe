import React, { ChangeEvent, FC, useState } from "react";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import styles from "./Layer.module.scss";
import { changeComponentTitle } from "../../../store/componentsReducer";
import { useDispatch } from "react-redux";
import { EyeInvisibleOutlined, LockOutlined } from "@ant-design/icons";
import {
  changeSelectedId,
  HideComponent,
  toggleSelectedComponentLock,
} from "../../../store/componentsReducer";
import { Input, Button, Space } from "antd";
import SortableContainer from "../../../components/QuestionComponents/DragSortable/SortableContainer";
import { SortableItem } from "../../../components/QuestionComponents/DragSortable/SortableItem";
import { moveComponent } from "../../../store/componentsReducer";
import classNames from "classnames";
const Layers: FC = () => {
  const dispatch = useDispatch();
  const [changingTitle, setChangingTitle] = useState("");
  const { componentList, selectedId } = useGetComponentInfo();
  function handleTitleClick(fe_id: string) {
    const curCom = componentList.find((c) => c.fe_id === fe_id);
    if (curCom && !curCom.isHidden) {
      if (fe_id !== selectedId) {
        dispatch(changeSelectedId(fe_id));
        setChangingTitle("");
      } else {
        setChangingTitle(fe_id);
      }
    }
  }
  function handleValueChange(event: ChangeEvent<HTMLInputElement>) {
    const newTitle = event.target.value.trim();
    if (!newTitle) return;
    if (!selectedId) return;
    dispatch(changeComponentTitle({ fe_id: selectedId, title: newTitle }));
  }
  function changeHidden(fe_id: string, isHidden: boolean) {
    dispatch(HideComponent({ fe_id, isHidden }));
  }
  function changeLocked(fe_id: string) {
    dispatch(toggleSelectedComponentLock({ fe_id }));
  }
  function handleDragEnd(oldIndex: number, newIndex: number) {
    console.log("oldIndex", oldIndex, "newIndex", newIndex);
    dispatch(moveComponent({ oldIndex, newIndex }));
  }

  const componentListWithId = componentList.map((c) => ({ ...c, id: c.fe_id }));

  return (
    <SortableContainer items={componentListWithId} onDragEnd={handleDragEnd}>
      {componentList.map((c) => {
        const { title, fe_id, isHidden, isLocked } = c;
        const titleDefaultClassName = styles.title;
        const titleSelectedClassName = styles.selected;
        const titleClassName = classNames({
          [titleDefaultClassName]: true,
          [titleSelectedClassName]: fe_id === selectedId,
        });
        return (
          <SortableItem id={fe_id} key={fe_id}>
            <div className={styles.wrapper}>
              <div
                onClick={() => handleTitleClick(fe_id)}
                className={titleClassName}
              >
                {fe_id === changingTitle && (
                  <Input
                    value={title}
                    onPressEnter={() => {
                      setChangingTitle("");
                    }}
                    onBlur={() => {
                      setChangingTitle("");
                    }}
                    onChange={handleValueChange}
                  />
                )}
                {fe_id !== changingTitle && <div>{title}</div>}
              </div>
              <div className={styles.handler}>
                <Space>
                  <Button
                    size="small"
                    shape="circle"
                    className={isHidden ? styles.btn : ""}
                    icon={<EyeInvisibleOutlined />}
                    type={isHidden ? "primary" : "text"}
                    onClick={() => changeHidden(fe_id, !isHidden)}
                  />
                  <Button
                    size="small"
                    shape="circle"
                    className={isLocked ? styles.btn : ""}
                    icon={<LockOutlined />}
                    type={isLocked ? "primary" : "text"}
                    onClick={() => changeLocked(fe_id)}
                  />
                </Space>
              </div>
            </div>
          </SortableItem>
        );
      })}
    </SortableContainer>
  );
};
export default Layers;
