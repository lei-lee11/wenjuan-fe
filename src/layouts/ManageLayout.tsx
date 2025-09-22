import React, { FC } from "react";
import { Outlet } from "react-router-dom";
import { Button, Space, Divider, message } from "antd";
import {
  EditOutlined,
  FileTextOutlined,
  StarOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import styles from "./ManageLayout.module.scss";
import { useRequest } from "ahooks";
import { useNavigate, useLocation } from "react-router-dom";
import { createQuestionService } from "../services/question";
const ManageLayout: FC = () => {
  const { pathname } = useLocation();
  const nav = useNavigate();
  //   const [loading,setloading]=useState(false);
  // async function handleCreate(){
  //       setloading(true);
  //       const data=await  createQuestionService();
  //       const {id} =data || {};
  //     if(id){
  //       nav(`/question/edit/${id}`);
  //       message.success('Hello, Ant Design!');
  //     }
  //     setloading(false);
  //   }
  const { loading, run: handleCreate } = useRequest(createQuestionService, {
    manual: true,
    onSuccess(reuslt) {
      nav(`/question/edit/${reuslt.id}`);
      message.success("创建成功");
    },
  });

  return (
    <>
      <div className={styles.container}>
        <div className={styles.left}>
          <Space direction="vertical" style={{ marginTop: "70px" }}>
            <Button
              type="primary"
              size="large"
              icon={<EditOutlined />}
              onClick={handleCreate}
              disabled={loading}
            >
              创建问卷
            </Button>
            <Divider size={"small"} />
            <Button
              type={pathname.startsWith("/manage/list") ? "default" : "text"}
              size="large"
              onClick={() => nav("/manage/list")}
              icon={<FileTextOutlined />}
            >
              我的问卷
            </Button>
            <Button
              type={pathname.startsWith("/manage/star") ? "default" : "text"}
              size="large"
              onClick={() => nav("/manage/star")}
              icon={<StarOutlined />}
            >
              星标问卷
            </Button>
            <Button
              type={pathname.startsWith("/manage/trash") ? "default" : "text"}
              size="large"
              onClick={() => nav("/manage/trash")}
              icon={<DeleteOutlined />}
            >
              回收站
            </Button>
          </Space>
        </div>
        <div className={styles.right}>
          <Outlet />
        </div>
      </div>
    </>
  );
};
export default ManageLayout;
