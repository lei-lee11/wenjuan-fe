import React, { FC, useMemo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { QuestionRadioStatPropsType } from "./interface";
const StatComponent: FC<QuestionRadioStatPropsType> = (
  props: QuestionRadioStatPropsType,
) => {
  const { stat = [] } = props;
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
  const sum = useMemo(() => {
    let s = 0;
    stat.forEach((item) => {
      s += item.count;
    });
    return s;
  }, [stat]);
  return (
    <div style={{ width: "300px", height: "400px", fontSize: "14px" }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            dataKey="count"
            animationDuration={500}
            data={stat}
            cx="50%"
            cy="50%"
            outerRadius={50}
            fill="#8884d8"
            label={(i) =>
              `${i.name}:${(((i.count as number) / sum) * 100).toFixed(2)}%`
            }
          >
            {stat.map((entry, index) => (
              <Cell
                key={`cell-${entry.name}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
export default StatComponent;
