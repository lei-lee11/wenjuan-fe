export type QuestionCheckboxPropsType = {
  title?: string;
  isVertical?: boolean;
  options?: Array<{
    value: string;
    text: string;
  }>;
  values?: string[];
  onChange?: (newProps: QuestionCheckboxPropsType) => void;
  disabled?: boolean;
};
export type QuestionCheckboxStatPropsType = {
  stat: Array<{ name: string; count: number }>;
};
export const QuestionCheckboxDefaultProps: QuestionCheckboxPropsType = {
  title: "多选标题",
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
  values: [],
};
