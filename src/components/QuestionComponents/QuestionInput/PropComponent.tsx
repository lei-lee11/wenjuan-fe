import React, { FC, useEffect } from "react";
import { Form, Input } from "antd";
import { QuestionInputPropsType } from "./interface";
const PropComponent: FC<QuestionInputPropsType> = (
  props: QuestionInputPropsType,
) => {
  const { title, placeholder, onChange, disabled } = props;
  const [form] = Form.useForm();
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
          <Input placeholder="请输入标题" />
        </Form.Item>
        <Form.Item label="Placeholder" name="placeholder">
          <Input placeholder="请输入Placeholder" />
        </Form.Item>
      </Form>
    </div>
  );
};
export default PropComponent;
