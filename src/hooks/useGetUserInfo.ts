import { useSelector } from "react-redux";
import { stateType } from "../store";
import { UserStateType } from "../store/userReducer";
function useGetUserInfo() {
  const { username, nickname } = useSelector<stateType>(
    (state) => state.user,
  ) as UserStateType;
  return { username, nickname };
}
export default useGetUserInfo;
