import { FC, useEffect, useState } from "react";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import ComponentProp from "./ComponentProp";
import PageSetting from "./PageSetting";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import { FileTextOutlined, SettingOutlined } from "@ant-design/icons";

enum TabKey {
  prop = "prop",
  setting = "setting",
}
const RightPanel: FC = () => {
  const [activeKey, setActiveKey] = useState(TabKey.prop);
  const { selectedId } = useGetComponentInfo();
  useEffect(() => {
    if (selectedId) {
      setActiveKey(TabKey.prop);
    } else {
      setActiveKey(TabKey.setting);
    }
  }, [selectedId]);
  const handleTabChange = (key: string) => {
    setActiveKey(key as TabKey);
  };
  const tabItems: TabsProps["items"] = [
    {
      key: TabKey.prop,
      label: (
        <span>
          <FileTextOutlined />
          属性
        </span>
      ),
      children: <ComponentProp />,
    },
    {
      key: TabKey.setting,
      label: (
        <span>
          <SettingOutlined />
          页面设置
        </span>
      ),
      children: <PageSetting />,
    },
  ];

  return (
    <div>
      <Tabs activeKey={activeKey} items={tabItems} onChange={handleTabChange} />
    </div>
  );
};
export default RightPanel;
