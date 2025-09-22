import React, { FC, useMemo, useRef } from "react";
import styles from "./StatHeader.module.scss";
import useGetPageInfo from "../../../hooks/useGetPageInfo";
import { QRCodeSVG } from "qrcode.react";
import {
  Button,
  Typography,
  Space,
  Input,
  Tooltip,
  InputRef,
  message,
  Popover,
} from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { LeftOutlined, CopyOutlined, QrcodeOutlined } from "@ant-design/icons";

const { Title } = Typography;
const StatHeader: FC = () => {
  const nav = useNavigate();
  const { title, isPublished } = useGetPageInfo();
  const { id } = useParams();
  const urlInputRef = useRef<InputRef>(null);
  function copy() {
    const elem = urlInputRef.current;
    if (elem === null) return;
    elem.select();
    document.execCommand("copy");
    message.success("复制成功");
  }
  //标题
  const TitleElem: FC = () => {
    return <Title>{title}</Title>;
  };

  // function LinkAndQRCodeElem ()  {
  //   if(!isPublished) return
  //   const url = `http://localhost:3000/question/${id}`
  //   return (
  //     <Space>
  //       <Input value={url} style={{width:'300px'}} ref={urlInputRef} />
  //       <Tooltip title="复制链接">
  //         <Button icon={<CopyOutlined />} onClick={copy}/>
  //       </Tooltip>
  //       <Popover content={<QRCodeSVG value={url} size={150}/>} trigger="click">
  //         <Button icon={<QrcodeOutlined />}></Button>
  //       </Popover>
  //     </Space>
  //   )
  // };
  //使用useMemo缓存二维码组件
  const LinkAndQRCodeElem = useMemo(() => {
    if (!isPublished) return;
    const url = `http://localhost:3000/question/${id}`;
    return (
      <Space>
        <Input value={url} style={{ width: "300px" }} ref={urlInputRef} />
        <Tooltip title="复制链接">
          <Button icon={<CopyOutlined />} onClick={copy} />
        </Tooltip>
        <Popover content={<QRCodeSVG value={url} size={150} />} trigger="click">
          <Button icon={<QrcodeOutlined />}></Button>
        </Popover>
      </Space>
    );
  }, [id, isPublished]);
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
                nav(-1);
              }}
            >
              返回
            </Button>
            <TitleElem />
          </Space>
        </div>
        <div className={styles.main}>{LinkAndQRCodeElem}</div>
        <div className={styles.right}>
          <Button
            type="primary"
            onClick={() => {
              nav(`/question/edit/${id}`);
            }}
          >
            编辑问卷
          </Button>
        </div>
      </div>
    </div>
  );
};
export default StatHeader;
