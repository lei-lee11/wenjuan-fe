import { useEffect, useState } from "react";
import { useRequest } from "ahooks";
import { useDispatch } from "react-redux";
import { loginReducer } from "../store/userReducer";
import { getUserInfoService } from "../services/user";
import useGetUserInfo from "../hooks/useGetUserInfo";
function useLoadUserData() {
  const [waitingUserData, setWaitingUserData] = useState<boolean>(true);
  const dispatch = useDispatch();
  const { run } = useRequest(getUserInfoService, {
    manual: true,
    onSuccess(result) {
      const { username, nickname } = result;
      dispatch(loginReducer({ username, nickname }));
    },
    onFinally() {
      setWaitingUserData(false);
    },
  });
  const { username } = useGetUserInfo();
  useEffect(() => {
    if (username) {
      setWaitingUserData(false);
      return;
    }
    run();
  }, [username]);
  return { waitingUserData };
}
export default useLoadUserData;
