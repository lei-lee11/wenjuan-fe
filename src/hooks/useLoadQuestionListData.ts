import { useSearchParams } from "react-router-dom";
import { useRequest } from "ahooks";
import type { SearchOption } from "../services/question";
import { getQuestionListService } from "../services/question";
const useLoadQuestionListData = (opt: Partial<SearchOption>) => {
  const { isStar = false, isDelete = false } = opt;
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";
  const page = Number(searchParams.get("page") || 1);
  const pageSize = Number(searchParams.get("pageSize") || 10);
  const { data, loading, error, refresh } = useRequest(
    async () =>
      getQuestionListService({ keyword, isStar, isDelete, page, pageSize }),
    {
      refreshDeps: [searchParams],
    },
  );
  return { data, loading, error, refresh };
};
export default useLoadQuestionListData;
