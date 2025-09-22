import React, { FC, useState, useEffect } from "react";
import { Pagination } from "antd";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
type PropsType = {
  total: number;
};
const ListPage: FC<PropsType> = (props: PropsType) => {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  useEffect(() => {
    const page = Number(searchParams.get("page")) || 1;
    setPage(page);
    const pageSize = Number(searchParams.get("pageSize")) || 10;
    setPageSize(pageSize);
  }, [searchParams]);
  function onChange(page: number, pageSize: number) {
    searchParams.set("page", page.toString());
    searchParams.set("pageSize", pageSize.toString());
    nav({
      pathname,
      search: searchParams.toString(),
    });
  }
  return (
    <div>
      <Pagination
        align="end"
        current={page}
        pageSize={pageSize}
        total={props.total}
        onChange={onChange}
      />
    </div>
  );
};
export default ListPage;
