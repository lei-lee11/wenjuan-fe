import { useKeyPress } from "ahooks";
import { useDispatch } from "react-redux";
import { ActionCreators } from "redux-undo";
import {
  deleteComponent,
  CopySelectedComponent,
  PasteCopiedComponent,
  selectPrevComponent,
  selectNextComponent,
} from "../store/componentsReducer";
const useBindCanvasKeyPress = () => {
  function isActiveElement(): boolean {
    const isActiveElement = document.activeElement;
    if (isActiveElement === document.body) return true;
    return false;
  }
  const dispatch = useDispatch();
  //删除组件
  useKeyPress(["backspace", "delete"], () => {
    if (!isActiveElement()) return;
    dispatch(deleteComponent());
  });
  //复制组件
  useKeyPress(["ctrl.c"], () => {
    if (!isActiveElement()) return;
    dispatch(CopySelectedComponent());
  });
  //粘贴组件
  useKeyPress(["ctrl.v"], () => {
    if (!isActiveElement()) return;
    dispatch(PasteCopiedComponent());
  });
  //选中上一个组件
  useKeyPress(["uparrow"], () => {
    if (!isActiveElement()) return;
    dispatch(selectPrevComponent());
  });
  //选中下一个组件
  useKeyPress(["downarrow"], () => {
    if (!isActiveElement()) return;
    dispatch(selectNextComponent());
  });
  //撤销
  useKeyPress(
    ["ctrl.z"],
    () => {
      if (!isActiveElement()) return;
      dispatch(ActionCreators.undo());
    },
    { exactMatch: true },
  );
  //重做
  useKeyPress(["ctrl.shift.z"], () => {
    if (!isActiveElement()) return;
    dispatch(ActionCreators.redo());
  });
};
export default useBindCanvasKeyPress;
