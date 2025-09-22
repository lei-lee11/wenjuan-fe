import React, { FC } from "react";
import { Typography, Input } from "antd";
import {
  QuestionTextAreaDefaultProps,
  QuestionTextAreaPropsType,
} from "./interface";
const { Paragraph } = Typography;
const Component: FC<QuestionTextAreaPropsType> = (
  props: QuestionTextAreaPropsType,
) => {
  const { title = "", placeholder = "" } = {
    ...QuestionTextAreaDefaultProps,
    ...props,
  };
  return (
    <div>
      <Paragraph strong>{title}</Paragraph>
      <div>
        <Input.TextArea placeholder={placeholder} />
      </div>
    </div>
  );
};
export default Component;
