import { FC, useEffect } from "react";
import { Checkbox, Form, Input } from "antd";
import { QuestionParagraphPropsType } from "./interface";
const PropComponent: FC<QuestionParagraphPropsType> = (
  props: QuestionParagraphPropsType,
) => {
  const { text, isCenter, onChange, disabled } = props;
  const [form] = Form.useForm();
  const { TextArea } = Input;
  function handleValueChange() {
    if (onChange) {
      onChange(form.getFieldsValue());
    }
  }
  useEffect(() => {
    form.setFieldsValue({ text, isCenter });
  }, [text, isCenter]);
  return (
    <Form
      form={form}
      layout="vertical"
      onValuesChange={handleValueChange}
      disabled={disabled}
      initialValues={{ text, isCenter }}
    >
      <Form.Item
        label="段落内容"
        name="text"
        rules={[{ required: true, message: "请输入段落内容" }]}
      >
        <TextArea />
      </Form.Item>
      <Form.Item name="isCenter" valuePropName="checked">
        <Checkbox> 居中显示 </Checkbox>
      </Form.Item>
    </Form>
  );
};
export default PropComponent;
