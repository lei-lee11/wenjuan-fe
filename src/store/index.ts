import { configureStore } from "@reduxjs/toolkit";
import userReducer from './userReducer';
import { UserStateType } from "./userReducer";

export type stateType={
  user:UserStateType;
}
export default configureStore({
  reducer: {
    user:userReducer,
  },
});