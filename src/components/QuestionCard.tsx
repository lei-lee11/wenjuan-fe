import React, { FC, useState } from "react";
import styles from "./QuestionCard.module.scss";
import { Button, Space, Divider, Tag, Popconfirm, message } from "antd";
import { useNavigate, Link } from "react-router-dom";
import { useRequest } from "ahooks";
import {
  updateQuestionService,
  duplicationQuestionService,
} from "../services/question";
import {
  EditOutlined,
  LineChartOutlined,
  CopyOutlined,
  DeleteOutlined,
  StarOutlined,
} from "@ant-design/icons";
export type PropsType = {
  _id: string;
  title: string;
  ispublished: boolean;
  isStar: boolean;
  answerCount: number;
  createdDate: string;
};
const QuestionCard: FC<PropsType> = (props: PropsType) => {
  const { _id, title, ispublished, isStar, answerCount, createdDate } = props;
  const nav = useNavigate();
  const [isStarState, setIsStarState] = useState(isStar);
  const [isDeleteState, setIsDeleteState] = useState(false);
  //标星
  const { run: updateIsStar, loading: loadingIsStar } = useRequest(
    async () => {
      await updateQuestionService(_id, { isStar: !isStar });
    },
    {
      manual: true,
      onSuccess() {
        message.success("标星成功");
        setIsStarState(!isStarState);
      },
    },
  );
  //复制问卷
  const { run: duplicateQuestion, loading: loadingDuplicateQuestion } =
    useRequest(
      async () => {
        await duplicationQuestionService(_id);
        nav(`/question/edit/${_id}`);
      },
      {
        manual: true,
      },
    );
  //删除问卷
  const { run: deleteQuestion, loading: loadingDeleteQuestion } = useRequest(
    async () => {
      await updateQuestionService(_id, { isDelete: true });
    },
    {
      manual: true,
      onSuccess() {
        message.success("删除成功");
        setIsDeleteState(true);
      },
    },
  );
  if (isDeleteState) return null;
  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <div className={styles.left}>
          <Link
            to={ispublished ? `/question/stat/${_id}` : `/question/edit/${_id}`}
          >
            <Space>
              {isStarState && <StarOutlined style={{ color: "red" }} />}
              {title}
            </Space>
          </Link>
        </div>
        <div className={styles.right}>
          <Space>
            {ispublished ? (
              <Tag color="processing">已发布</Tag>
            ) : (
              <Tag>未发布</Tag>
            )}
            <span>答卷:{answerCount}</span>
            <span>{createdDate}</span>
          </Space>
        </div>
      </div>
      <Divider style={{ margin: "12px 0" }} />
      <div className={styles["button-container"]}>
        <div className={styles.left}>
          <Space>
            <Button
              icon={<EditOutlined />}
              type="text"
              size="small"
              onClick={() => nav(`/question/edit/${_id}`)}
            >
              编辑问卷
            </Button>
            <Button
              icon={<LineChartOutlined />}
              type="text"
              size="small"
              onClick={() => nav(`/question/stat/${_id}`)}
              disabled={!ispublished}
            >
              统计问卷
            </Button>
          </Space>
        </div>
        <div className={styles.right}>
          <Space>
            <Button
              icon={<StarOutlined />}
              type="text"
              size="small"
              onClick={updateIsStar}
              disabled={loadingIsStar}
            >
              {isStarState ? "取消标星" : "标星"}
            </Button>
            <Popconfirm
              title="确定复制该问卷？"
              okText="确定"
              cancelText="取消"
              disabled={loadingDuplicateQuestion}
              onConfirm={duplicateQuestion}
            >
              <Button icon={<CopyOutlined />} type="text" size="small">
                复制
              </Button>
            </Popconfirm>
            <Popconfirm
              title="确定删除该问卷？"
              okText="确定"
              cancelText="取消"
              disabled={loadingDeleteQuestion}
              onConfirm={deleteQuestion}
            >
              <Button icon={<DeleteOutlined />} type="text" size="small">
                删除
              </Button>
            </Popconfirm>
          </Space>
        </div>
      </div>
    </div>
  );
};
export default QuestionCard;
