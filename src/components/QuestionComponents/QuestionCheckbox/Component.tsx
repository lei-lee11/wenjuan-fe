import React, { FC } from "react";
import { Typography, Checkbox } from "antd";
import {
  QuestionCheckboxPropsType,
  QuestionCheckboxDefaultProps,
} from "./interface";
const { Paragraph } = Typography;
const Component: FC<QuestionCheckboxPropsType> = (
  props: QuestionCheckboxPropsType,
) => {
  const CheckboxGroup = Checkbox.Group;
  const {
    title = "",
    options = [],
    values = [],
    disabled,
    isVertical,
  } = { ...QuestionCheckboxDefaultProps, ...props };

  return (
    <div>
      <Paragraph>{title}</Paragraph>
      <CheckboxGroup
        options={options.map((item) => {
          return {
            label: item.text,
            value: item.value,
          };
        })}
        value={values}
        disabled={disabled}
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
        }}
      />
    </div>
  );
};
export default Component;
