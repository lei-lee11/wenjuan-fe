import { configureStore } from "@reduxjs/toolkit";
import userReducer from './userReducer';
import { UserStateType } from "./userReducer";
import componentsReducer,{ ComponentsStateType } from './componentsReducer';

export type stateType={
  user:UserStateType;
  components:ComponentsStateType;
}
export default configureStore({
  reducer: {
    user:userReducer,
    components:componentsReducer
  },
});