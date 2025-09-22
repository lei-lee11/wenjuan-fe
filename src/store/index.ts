import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userReducer";
import undoable, { StateWithHistory, excludeAction } from "redux-undo";
import { UserStateType } from "./userReducer";
import componentsReducer, { ComponentsStateType } from "./componentsReducer";
import pageInfoReducer, { PageInfoStateType } from "./pageInfoReducer";

export type stateType = {
  user: UserStateType;
  components: StateWithHistory<ComponentsStateType>;
  pageInfo: PageInfoStateType;
};
export default configureStore({
  reducer: {
    user: userReducer,
    //没有undo
    // components:componentsReducer,

    //添加undo
    components: undoable(componentsReducer, {
      limit: 20,
      filter: excludeAction([
        "components/resetCompoents",
        "components/changeSelectedId",
        "components/CopySelectedComponent",
        "components/selectPrevComponent",
        "components/selectNextComponent",
      ]),
    }),
    pageInfo: pageInfoReducer,
  },
});
