import { useSelector } from "react-redux";
import { stateType } from "../store";
import { PageInfoStateType } from "../store/pageInfoReducer";
const useGetPageInfo = () => {
  const pageInfo = useSelector<stateType>(
    (state) => state.pageInfo,
  ) as PageInfoStateType;
  const { title, desc, css, js, isPublished } = pageInfo;
  return { title, desc, css, js, isPublished };
};
export default useGetPageInfo;
