import React, { FC, useEffect } from "react";
import { Form, Input } from "antd";
import { QuestionTextAreaPropsType } from "./interface";
const PropComponent: FC<QuestionTextAreaPropsType> = (
  props: QuestionTextAreaPropsType,
) => {
  const { title, placeholder, onChange, disabled } = props;
  const [form] = Form.useForm();
  const { TextArea } = Input;
  function handleValueChange() {
    if (onChange) {
      onChange(form.getFieldsValue());
    }
  }
  useEffect(() => {
    form.setFieldsValue({ title, placeholder });
  }, [title, placeholder]);
  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        onValuesChange={handleValueChange}
        disabled={disabled}
        initialValues={{ title, placeholder }}
      >
        <Form.Item label="标题" name="title" required={true}>
          <Input />
        </Form.Item>
        <Form.Item label="Placeholder" name="placeholder">
          <TextArea />
        </Form.Item>
      </Form>
    </div>
  );
};
export default PropComponent;
