import React, { FC } from "react";
import { Button, Space, Tooltip } from "antd";
import { useDispatch } from "react-redux";
import { ActionCreators } from "redux-undo";
import {
  deleteComponent,
  HideComponent,
  CopySelectedComponent,
  PasteCopiedComponent,
  toggleSelectedComponentLock,
  moveComponent,
} from "../../../store/componentsReducer";
import {
  BlockOutlined,
  CopyOutlined,
  DeleteOutlined,
  EyeInvisibleOutlined,
  LockOutlined,
  UpOutlined,
  DownOutlined,
  UndoOutlined,
  RedoOutlined,
} from "@ant-design/icons";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
const EditToolBar: FC = () => {
  const dispatch = useDispatch();
  const { selectedId, componentList } = useGetComponentInfo();
  const selectedIdIndex = componentList.findIndex(
    (c) => c.fe_id === selectedId,
  );
  const isFirst = selectedIdIndex <= 0;
  const isLast = selectedIdIndex >= componentList.length - 1;
  function handleDelete() {
    dispatch(deleteComponent());
  }
  function handleHide() {
    dispatch(HideComponent({ fe_id: selectedId, isHidden: true }));
  }
  function handleCopy() {
    dispatch(CopySelectedComponent());
  }
  function handlePaste() {
    dispatch(PasteCopiedComponent());
  }
  function handleLock() {
    dispatch(toggleSelectedComponentLock({ fe_id: selectedId }));
  }
  function handleUp() {
    dispatch(
      moveComponent({
        oldIndex: selectedIdIndex,
        newIndex: selectedIdIndex - 1,
      }),
    );
  }
  function handleDown() {
    dispatch(
      moveComponent({
        oldIndex: selectedIdIndex,
        newIndex: selectedIdIndex + 1,
      }),
    );
  }
  function undo() {
    dispatch(ActionCreators.undo());
  }
  function redo() {
    dispatch(ActionCreators.redo());
  }
  return (
    <Space>
      <Tooltip title="删除选中组件">
        <Button
          shape="circle"
          icon={<DeleteOutlined />}
          onClick={handleDelete}
        ></Button>
      </Tooltip>

      <Tooltip title="隐藏选中组件">
        <Button
          shape="circle"
          icon={<EyeInvisibleOutlined />}
          onClick={handleHide}
        ></Button>
      </Tooltip>
      <Tooltip title="复制选中组件">
        <Button
          shape="circle"
          icon={<CopyOutlined />}
          onClick={handleCopy}
        ></Button>
      </Tooltip>
      <Tooltip title="粘贴选中组件">
        <Button
          shape="circle"
          icon={<BlockOutlined />}
          onClick={handlePaste}
        ></Button>
      </Tooltip>
      <Tooltip title="锁定选中组件">
        <Button
          shape="circle"
          icon={<LockOutlined />}
          onClick={handleLock}
        ></Button>
      </Tooltip>
      <Tooltip title="上移">
        <Button
          shape="circle"
          disabled={isFirst}
          icon={<UpOutlined />}
          onClick={handleUp}
        ></Button>
      </Tooltip>
      <Tooltip title="下移">
        <Button
          shape="circle"
          disabled={isLast}
          icon={<DownOutlined />}
          onClick={handleDown}
        ></Button>
      </Tooltip>
      <Tooltip title="撤销">
        <Button shape="circle" icon={<UndoOutlined />} onClick={undo}></Button>
      </Tooltip>
      <Tooltip title="重做">
        <Button shape="circle" icon={<RedoOutlined />} onClick={redo}></Button>
      </Tooltip>
    </Space>
  );
};
export default EditToolBar;
