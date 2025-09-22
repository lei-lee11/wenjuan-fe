import React, { FC, useState } from "react";
import styles from "./List.module.scss";
import ListSearch from "../../components/ListSearch";
import {
  Typography,
  Table,
  Button,
  Space,
  Popconfirm,
  Spin,
  message,
} from "antd";
import useLoadQuestionListData from "../../hooks/useLoadQuestionListData";
import { useRequest } from "ahooks";
import {
  updateQuestionService,
  batchDeleteQuestionService,
} from "../../services/question";
import ListPage from "../../components/ListPage";
const { Title } = Typography;
const Trash: FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const {
    data = {},
    loading,
    refresh,
  } = useLoadQuestionListData({ isDelete: true });
  const { list = [], total } = data;
  function del() {
    deleteQuestion();
  }
  const { run: recoverDelete, loading: loadingRecover } = useRequest(
    async () => {
      for await (const id of selectedIds) {
        await updateQuestionService(id, { isDelete: false });
      }
    },
    {
      manual: true,
      onSuccess() {
        message.success("恢复成功");
        refresh();
        setSelectedIds([]);
      },
    },
  );
  const { run: deleteQuestion, loading: loadingDelete } = useRequest(
    async () => {
      await batchDeleteQuestionService(selectedIds);
    },
    {
      manual: true,
      debounceWait: 500,
      onSuccess() {
        message.success("删除成功");
        refresh();
        setSelectedIds([]);
      },
    },
  );
  const tableColums = [
    {
      title: "问题",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "是否发布",
      dataIndex: "ispublished",
      key: "ispublished",
      render: (ispublished: boolean) => (ispublished ? "是" : "否"),
    },
    {
      title: "回答数",
      dataIndex: "answerCount",
      key: "answerCount",
    },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      key: "createdAt",
    },
  ];
  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>回收站</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.content}>
        <div style={{ textAlign: "center" }}>
          {loading && <Spin size="large" />}
        </div>
        {!loading && list.length > 0 && (
          <div>
            <Space style={{ marginBottom: "16px" }}>
              <Popconfirm
                title="确定永久删除？"
                okText="确定"
                cancelText="取消"
                onConfirm={del}
              >
                <Button danger disabled={selectedIds.length === 0}>
                  彻底删除
                </Button>
              </Popconfirm>

              <Button
                disabled={selectedIds.length === 0 || loadingRecover}
                onClick={recoverDelete}
              >
                恢复
              </Button>
            </Space>
            <Table
              dataSource={list}
              columns={tableColums}
              pagination={false}
              rowKey={(q: any) => q._id}
              rowSelection={{
                type: "checkbox",
                onChange: (selectedRowKeys) => {
                  setSelectedIds(selectedRowKeys as string[]);
                  console.log(selectedRowKeys);
                },
              }}
            />
          </div>
        )}
      </div>
      <div className={styles.footer}>
        <ListPage total={total} />
      </div>
    </>
  );
};
export default Trash;
