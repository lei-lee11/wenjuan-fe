import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Component from "../../components/QuestionComponents/QuestionInfo/Component";
const meta = {
  title: "Question/QuestionInfo",
  component: Component,
} satisfies Meta<typeof Component>;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: {},
};
//默认属性
export const SetProps: Story = {
  args: {
    title: "hello",
    desc: "world",
  },
};
export const DescBreakLine: Story = {
  args: {
    title: "hello",
    desc: "a\nb\nc",
  },
};
export default meta;
