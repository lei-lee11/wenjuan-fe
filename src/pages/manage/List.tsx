import React, { FC, useEffect, useState, useRef } from "react";
import QuestionCard from "../../components/QuestionCard";
import styles from "./List.module.scss";
import { useDebounceFn, useRequest } from "ahooks";
import ListSearch from "../../components/ListSearch";
import { useSearchParams } from "react-router-dom";
import { getQuestionListService } from "../../services/question";
import { Typography } from "antd";
const { Title } = Typography;
const List: FC = () => {
  const [list, setList] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const haveMoreData = total > list.length;
  const [searchParams] = useSearchParams();
  const containerRef = useRef<HTMLDivElement>(null);
  const keyword = searchParams.get("keyword") || "";
  useEffect(() => {
    setList([]);
    setPage(1);
    setTotal(0);
  }, [keyword]);
  //防抖
  const { run: loadData, loading } = useRequest(
    async () => {
      const data = await getQuestionListService({
        keyword,
        isStar: searchParams.get("isStar") === "true",
        isDelete: searchParams.get("isDelete") === "true",
        page,
        pageSize,
      });
      return data;
    },
    {
      manual: true,
      onSuccess: (result) => {
        const { list: l = [], total = 0 } = result;
        setList(list.concat(l));
        setTotal(total);
        setPage(page + 1);
      },
    },
  );
  const { run: tryLoadMore } = useDebounceFn(
    () => {
      const elem = containerRef.current;
      if (elem === null) return;
      const domRect = elem.getBoundingClientRect();
      if (domRect.bottom < document.documentElement.clientHeight) {
        loadData();
      }
    },
    {
      wait: 500,
    },
  );
  useEffect(() => {
    tryLoadMore();
  }, [searchParams, haveMoreData]);

  useEffect(() => {
    if (haveMoreData) {
      window.addEventListener("scroll", tryLoadMore);
    }
    return () => {
      window.removeEventListener("scroll", tryLoadMore);
    };
  });
  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>我的问卷</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.content}>
        {list.length > 0 &&
          list.map((ques: any) => {
            return <QuestionCard key={ques._id} {...ques} />;
          })}
      </div>
      <div className={styles.footer}>
        <div ref={containerRef}>loading...上滑加载更多</div>
      </div>
    </>
  );
};
export default List;
