import { QuestionParagraphDefaultProps } from "./interface";
import QuestionParagraph from "./Component";
import QuestionParagraphPropComponent from "./PropComponent";
export * from "./interface";

export default {
  title: "段落",
  type: "questionParagraph",
  Component: QuestionParagraph,
  PropComponent: QuestionParagraphPropComponent,
  defaultProps: QuestionParagraphDefaultProps,
};
