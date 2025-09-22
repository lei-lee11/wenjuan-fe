import React, { FC, useState } from "react";
import { getQuestionStatListService } from "../../../services/stat";
import { useRequest } from "ahooks";
import { Table, Pagination, Spin } from "antd";
import { useParams } from "react-router-dom";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
type PropsType = {
  selectedComponentId: string;
  setSelectedComponentId: (id: string) => void;
  setSelectedComponentType: (type: string) => void;
};
const PageStat: FC<PropsType> = (props: PropsType) => {
  const { id = "" } = useParams();
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [list, setList] = useState([]);
  const {
    selectedComponentId,
    setSelectedComponentId,
    setSelectedComponentType,
  } = props;
  const { loading } = useRequest(
    async () => {
      const res = await getQuestionStatListService(id, {
        page: 1,
        pageSize: 10,
      });
      return res;
    },
    {
      refreshDeps: [page, pageSize, id],
      onSuccess: (res) => {
        const { total, list = [] } = res;
        setTotal(total);
        setList(list);
      },
    },
  );

  const { componentList } = useGetComponentInfo();
  const columns = componentList.map((item) => {
    const { fe_id, title, props = {}, type } = item;
    const colTitle = props.title || title;
    return {
      title: (
        <div
          style={{ cursor: "pointer" }}
          onClick={() => {
            setSelectedComponentId(fe_id);
            setSelectedComponentType(type);
          }}
        >
          <span
            style={{
              color: selectedComponentId === fe_id ? "#1890ff" : "inherit",
            }}
          >
            {colTitle}
          </span>
        </div>
      ),
      dataIndex: fe_id,
    };
  });
  const tableElem = (
    <div>
      {!loading && (
        <Table columns={columns} dataSource={list} pagination={false} />
      )}
      <Pagination
        align="center"
        current={page}
        total={total}
        pageSize={pageSize}
        onChange={(page) => {
          setPage(page);
        }}
        onShowSizeChange={(page, pageSize) => {
          setPage(page);
          setPageSize(pageSize);
        }}
      />
    </div>
  );
  const LoadingElem = (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <Spin />
    </div>
  );
  return (
    <div>
      {" "}
      {loading && LoadingElem}
      {tableElem}
    </div>
  );
};
export default PageStat;
