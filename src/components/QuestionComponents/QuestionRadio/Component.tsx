import { FC } from "react";
import { Radio, Typography } from "antd";
import { QuestionRadioPropsType, QuestionRadioDefaultProps } from "./interface";
const { Paragraph } = Typography;
const Component: FC<QuestionRadioPropsType> = (
  props: QuestionRadioPropsType,
) => {
  const {
    title = "",
    isVertical = false,
    options = [],
    value = "",
  } = { ...QuestionRadioDefaultProps, ...props };
  return (
    <div>
      <Paragraph>{title}</Paragraph>
      <Radio.Group
        value={value}
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
        }}
        options={options.map((item) => {
          return {
            label: item.text,
            value: item.value,
          };
        })}
      ></Radio.Group>
    </div>
  );
};
export default Component;
