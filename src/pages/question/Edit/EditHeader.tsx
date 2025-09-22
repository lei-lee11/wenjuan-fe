import React, { FC } from "react";
import { Button, Typography, Space } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./EditHeader.module.scss";
import { LeftOutlined, LoadingOutlined } from "@ant-design/icons";
import EditToolBar from "./EditToolBar";
import useGetPageInfo from "../../../hooks/useGetPageInfo";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { updateQuestionService } from "../../../services/question";
import { useRequest, useKeyPress, useDebounceEffect } from "ahooks";
const { Title } = Typography;
// 标题组件
const TitleElem: FC = () => {
  const { title } = useGetPageInfo();
  return <Title>{title}</Title>;
};
//保存按钮
const SaveButton: FC = () => {
  const { id } = useParams();
  const { componentList } = useGetComponentInfo();
  const { title, desc, css, js } = useGetPageInfo();

  useKeyPress(["ctrl.s"], (event: KeyboardEvent) => {
    event.preventDefault();
    if (!loading) save();
  });
  const { loading, run: save } = useRequest(
    async () => {
      if (!id) return;
      await updateQuestionService(id, { title, desc, css, js, componentList });
    },
    { manual: true },
  );
  //自动保存
  useDebounceEffect(
    () => {
      if (!loading) save();
    },
    [componentList, title, desc, css, js],
    { wait: 3000 },
  );
  return (
    <Button
      disabled={loading}
      onClick={save}
      icon={loading ? <LoadingOutlined /> : null}
    >
      保存
    </Button>
  );
};
//发布按钮
const PublishButton: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { componentList } = useGetComponentInfo();
  const { title, desc, css, js } = useGetPageInfo();
  const { loading, run: publish } = useRequest(
    async () => {
      if (!id) return;
      await updateQuestionService(id, {
        title,
        desc,
        css,
        js,
        componentList,
        isPublished: true,
      });
    },
    {
      manual: true,
      onSuccess: () => {
        navigate(`/question/stat/${id}`);
      },
    },
  );

  return (
    <Button
      type="primary"
      disabled={loading}
      onClick={publish}
      icon={loading ? <LoadingOutlined /> : null}
    >
      发布
    </Button>
  );
};
const EditHeader: FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles["header-wapper"]}>
      <div className={styles.header}>
        <div className={styles.left}>
          <Space>
            <Button
              className={styles.back}
              type="link"
              icon={<LeftOutlined />}
              onClick={() => {
                navigate(-1);
              }}
            >
              返回
            </Button>
            <TitleElem />
          </Space>
        </div>
        <div className={styles.main}>
          <EditToolBar />
        </div>
        <div className={styles.right}>
          <Space>
            <SaveButton />
            <PublishButton />
          </Space>
        </div>
      </div>
    </div>
  );
};
export default EditHeader;
