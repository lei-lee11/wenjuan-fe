import useGetUseInfo from "../hooks/useGetUserInfo";
import { useLocation, useNavigate } from "react-router-dom";
import { LOGIN_PATH, REGISTER_PATH, LIST_PATH, HOME_PATH } from "../router";
import { useEffect } from "react";
function useNavPage(waitingUserData: boolean) {
  const { username } = useGetUseInfo();
  const { pathname } = useLocation();
  const nav = useNavigate();
  useEffect(() => {
    if (waitingUserData) {
      // 等待数据加载完成
      return;
    }
    if (username) {
      // 已登录
      if ([LOGIN_PATH, REGISTER_PATH].includes(pathname)) {
        nav(LIST_PATH);
      }
      return;
    }
    //未登录
    if ([LOGIN_PATH, HOME_PATH, REGISTER_PATH].includes(pathname)) {
      return;
    } else {
      nav(LOGIN_PATH);
    }
  }, [username, pathname, waitingUserData]);
}
export default useNavPage;
