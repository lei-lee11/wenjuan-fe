export type QuestionRadioPropsType = {
  title?: string;
  isVertical?: boolean;
  options?: Array<{
    value: string;
    text: string;
  }>;
  value?: string;
  onChange?: (newProps: QuestionRadioPropsType) => void;
  disabled?: boolean;
};
export type QuestionRadioStatPropsType = {
  stat: Array<{ name: string; count: number }>;
};
export const QuestionRadioDefaultProps: QuestionRadioPropsType = {
  title: "单选标题",
  isVertical: false,
  options: [
    {
      value: "item1",
      text: "选项1",
    },
    {
      value: "item2",
      text: "选项2",
    },
  ],
  value: "",
};
