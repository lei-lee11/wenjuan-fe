import { FC } from "react";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import Componentlib from "./Componentlib";
import Layers from "./Layers";
import { AppstoreAddOutlined, BarsOutlined } from "@ant-design/icons";
const LeftPanel: FC = () => {
  const tabItems: TabsProps["items"] = [
    {
      key: "componentlib",
      label: (
        <span>
          <AppstoreAddOutlined />
          组件库
        </span>
      ),
      children: <Componentlib />,
    },
    {
      key: "layers",
      label: (
        <span>
          <BarsOutlined />
          图层
        </span>
      ),
      children: <Layers />,
    },
  ];

  return (
    <div>
      <Tabs defaultActiveKey="componentlib" items={tabItems} />
    </div>
  );
};
export default LeftPanel;
