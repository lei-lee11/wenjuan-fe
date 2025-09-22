import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import { ComponentPropsType } from "../../components/QuestionComponents";
import { arrayMove } from "@dnd-kit/sortable";
import cloneDeep from "lodash/cloneDeep";
export type ComponentInfoType = {
  fe_id: string;
  type: string;
  title: string;
  isHidden?: boolean;
  isLocked?: boolean;
  props: ComponentPropsType;
};
export type ComponentsStateType = {
  selectedId: string;
  componentList: Array<ComponentInfoType>;
  copidComponent: ComponentInfoType | null;
};
const INIT_STATE: ComponentsStateType = {
  selectedId: "",
  componentList: [],
  copidComponent: null,
};

export const componentSlice = createSlice({
  name: "components",
  initialState: INIT_STATE,
  reducers: {
    //重置所有租价
    resetCompoents(
      state: ComponentsStateType,
      action: PayloadAction<ComponentsStateType>,
    ) {
      return action.payload;
    },
    //修改selectedID
    changeSelectedId: (
      state: ComponentsStateType,
      action: PayloadAction<string>,
    ) => {
      const { selectedId } = state;
      state.selectedId = action.payload === selectedId ? "" : action.payload;
    },
    //添加组件到画布
    addComponent: (
      state: ComponentsStateType,
      action: PayloadAction<ComponentInfoType>,
    ) => {
      const newComponent = action.payload;
      const { selectedId, componentList } = state;
      const index = componentList.findIndex(
        (item) => item.fe_id === selectedId,
      );
      if (index === -1) {
        componentList.push(newComponent);
      } else {
        componentList.splice(index + 1, 0, newComponent);
      }
      state.selectedId = newComponent.fe_id;
    },
    //修改组件属性
    changeComponentProps: (state, action: PayloadAction<ComponentInfoType>) => {
      const { fe_id, props } = action.payload;
      const targetComponent = state.componentList.find(
        (c) => c.fe_id === fe_id,
      );
      if (targetComponent) targetComponent.props = props;
    },
    //删除组件
    deleteComponent: (state: ComponentsStateType) => {
      const { selectedId, componentList } = state;
      const visibleComponentList = componentList.filter((c) => !c.isHidden);
      const VisibleIndex = visibleComponentList.findIndex(
        (c) => c.fe_id === selectedId,
      );
      //重新计算selectedID
      const length = visibleComponentList.length;
      if (VisibleIndex < 0) return;
      if (length > 1) {
        //如果删除的是最后一个组件，选中新的最后一个组件
        if (VisibleIndex + 1 === length) {
          state.selectedId = visibleComponentList[VisibleIndex - 1].fe_id;
        } else {
          state.selectedId = visibleComponentList[VisibleIndex + 1].fe_id;
        }
      } else {
        state.selectedId = "";
      }
      const index = componentList.findIndex((c) => c.fe_id === selectedId);
      if (index > -1) componentList.splice(index, 1);
    },
    //隐藏组件

    HideComponent(
      state: ComponentsStateType,
      action: PayloadAction<{ fe_id: string; isHidden: boolean }>,
    ) {
      const { fe_id, isHidden } = action.payload;
      const { componentList } = state;
      const curCom = componentList.find((c) => c.fe_id === fe_id);
      if (curCom) {
        curCom.isHidden = isHidden;
        state.selectedId = isHidden ? "" : fe_id;
      }
    },
    //复制选中组件
    CopySelectedComponent(state: ComponentsStateType) {
      const { selectedId, componentList } = state;
      const selectedComponent = componentList.find(
        (c) => c.fe_id === selectedId,
      );
      if (selectedComponent) {
        state.copidComponent = cloneDeep(selectedComponent);
      }
    },
    //粘贴复制的组件
    PasteCopiedComponent(state: ComponentsStateType) {
      const { copidComponent, componentList, selectedId } = state;
      if (copidComponent) {
        copidComponent.fe_id = nanoid();
        const index = componentList.findIndex((c) => c.fe_id === selectedId);
        if (index === -1) componentList.push(copidComponent);
        else {
          componentList.splice(index + 1, 0, copidComponent);
        }
        state.selectedId = copidComponent.fe_id;
      }
    },
    //选中上一个组件
    selectPrevComponent(state: ComponentsStateType) {
      const { componentList, selectedId } = state;
      const visibleComponentList = componentList.filter((c) => !c.isHidden);
      const index = visibleComponentList.findIndex(
        (c) => c.fe_id === selectedId,
      );
      if (index === -1) state.selectedId = visibleComponentList[0].fe_id;
      else {
        if (index > 0) {
          state.selectedId = visibleComponentList[index - 1].fe_id;
        } else {
          state.selectedId =
            visibleComponentList[visibleComponentList.length - 1].fe_id;
        }
      }
    },
    //选中下一个组件
    selectNextComponent(state: ComponentsStateType) {
      const { componentList, selectedId } = state;
      const visibleComponentList = componentList.filter((c) => !c.isHidden);
      const index = visibleComponentList.findIndex(
        (c) => c.fe_id === selectedId,
      );
      if (index === -1) state.selectedId = visibleComponentList[0].fe_id;
      else {
        if (index < visibleComponentList.length - 1) {
          state.selectedId = visibleComponentList[index + 1].fe_id;
        } else state.selectedId = visibleComponentList[0].fe_id;
      }
    },
    //锁定选中组件
    toggleSelectedComponentLock(
      state: ComponentsStateType,
      action: PayloadAction<{ fe_id: string }>,
    ) {
      const { componentList } = state;
      const { fe_id } = action.payload;
      const selectedComponent = componentList.find((c) => c.fe_id === fe_id);
      if (selectedComponent) {
        selectedComponent.isLocked = !selectedComponent.isLocked;
      }
    },
    //修改组件标题
    changeComponentTitle(
      state: ComponentsStateType,
      action: PayloadAction<{ fe_id: string; title: string }>,
    ) {
      const { fe_id, title } = action.payload;
      const { componentList } = state;
      const curCom = componentList.find((c) => c.fe_id === fe_id);
      if (curCom) {
        curCom.title = title;
      }
    },

    //移动组件
    moveComponent(
      state: ComponentsStateType,
      action: PayloadAction<{ oldIndex: number; newIndex: number }>,
    ) {
      const { componentList } = state;
      const { oldIndex, newIndex } = action.payload;
      state.componentList = arrayMove(componentList, oldIndex, newIndex);
    },
  },
});
export const {
  resetCompoents,
  changeSelectedId,
  addComponent,
  changeComponentProps,
  deleteComponent,
  HideComponent,
  CopySelectedComponent,
  PasteCopiedComponent,
  selectPrevComponent,
  selectNextComponent,
  toggleSelectedComponentLock,
  changeComponentTitle,
  moveComponent,
} = componentSlice.actions;
export default componentSlice.reducer;
