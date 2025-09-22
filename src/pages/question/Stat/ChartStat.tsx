import React, { FC, useState, useEffect } from "react";
import { getComponentStatService } from "../../../services/stat";
import { useParams } from "react-router-dom";
import { useRequest } from "ahooks";
import { getComponentConfByType } from "../../../components/QuestionComponents";
import { Typography } from "antd";
const { Title } = Typography;
type PropsType = {
  selectedComponentId: string;
  selectedComponentType: string;
};
const ChartStat: FC<PropsType> = (props: PropsType) => {
  const { id = "" } = useParams();
  const [stat, setStat] = useState([]);
  const { selectedComponentId, selectedComponentType } = props;

  const { run } = useRequest(
    async () => {
      const res = await getComponentStatService(id, selectedComponentId);
      return res;
    },
    {
      manual: true,
      onSuccess: (res) => {
        setStat(res.stat);
      },
    },
  );
  useEffect(() => {
    if (selectedComponentId) run();
  }, [selectedComponentId, id]);
  function genStatElem() {
    if (!selectedComponentId) return <div>未选中组件</div>;
    const { StatComponent } =
      getComponentConfByType(selectedComponentType) || {};
    if (!StatComponent) return <div>该组件无统计结果</div>;
    console.log(stat);
    return <StatComponent stat={stat} />;
  }
  return (
    <div>
      <Title level={3}>组件统计</Title>
      <div>{genStatElem()}</div>
    </div>
  );
};
export default ChartStat;
