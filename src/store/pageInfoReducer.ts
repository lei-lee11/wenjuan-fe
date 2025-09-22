import { createSlice, PayloadAction } from "@reduxjs/toolkit";
export type PageInfoStateType = {
  title: string;
  desc?: string;
  css?: string;
  js?: string;
  isPublished: boolean;
};
const INIT_STATE: PageInfoStateType = {
  title: "",
  desc: "",
  css: "",
  js: "",
  isPublished: false,
};
export const pageInfoSlice = createSlice({
  name: "pageInfo",
  initialState: INIT_STATE,
  reducers: {
    resetPageInfo(
      state: PageInfoStateType,
      action: PayloadAction<PageInfoStateType>,
    ) {
      return action.payload;
    },
  },
});
export const { resetPageInfo } = pageInfoSlice.actions;
export default pageInfoSlice.reducer;
