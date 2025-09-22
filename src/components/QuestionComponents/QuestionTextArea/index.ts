import Component from "./Component";
import { QuestionTextAreaDefaultProps } from "./interface";
import PropComponent from "./PropComponent";

export * from "./interface";
//input组件配置
export default {
  title: "输入框",
  type: "questionTextArea",
  Component,
  PropComponent,
  defaultProps: QuestionTextAreaDefaultProps,
};
