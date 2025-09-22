import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getQuestionService } from "../services/question";
import { useDispatch } from "react-redux";
import { resetCompoents } from "../store/componentsReducer";
import { useRequest } from "ahooks";
import { resetPageInfo } from "../store/pageInfoReducer";
function useLoadQuestionData() {
  const { id = "" } = useParams();
  const dispatch = useDispatch();
  const { loading, data, error, run } = useRequest(
    async (id: string) => {
      if (!id) throw new Error("id不存在");
      return await getQuestionService(id);
    },
    {
      manual: true,
    },
  );
  useEffect(() => {
    if (!data) return;
    const {
      title = "",
      componentList = [],
      desc = "",
      js = "",
      css = "",
      isPublished = false,
    } = data;
    dispatch(
      resetCompoents({ selectedId: "", componentList, copidComponent: null }),
    );
    dispatch(resetPageInfo({ title, desc, css, js, isPublished }));
  }, [data]);

  useEffect(() => {
    run(id);
  }, [id]);
  return { loading, error, data };
}
export default useLoadQuestionData;
