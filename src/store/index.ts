import { configureStore } from "@reduxjs/toolkit";
import userReducer from './userReducer';
import { UserStateType } from "./userReducer";
import componentsReducer,{ ComponentsStateType } from './componentsReducer';
import pageInfoReducer,{ PageInfoStateType } from "./pageInfoReducer";

export type stateType={
  user:UserStateType;
  components:ComponentsStateType;
  pageInfo:PageInfoStateType;
}
export default configureStore({
  reducer: {
    user:userReducer,
    components:componentsReducer,
    pageInfo:pageInfoReducer

  },
});