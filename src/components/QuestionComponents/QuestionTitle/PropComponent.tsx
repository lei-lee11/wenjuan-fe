import React, { FC, useEffect } from "react";
import { Checkbox, Form, Input, Select } from "antd";
import { QuestionTitlePropsType } from "./interface";
const PropComponent: FC<QuestionTitlePropsType> = (
  props: QuestionTitlePropsType,
) => {
  const { text, level, isCenter, onChange, disabled } = props;
  const [form] = Form.useForm();
  function handleValueChange() {
    if (onChange) {
      onChange(form.getFieldsValue());
    }
  }
  useEffect(() => {
    form.setFieldsValue({ text, level, isCenter });
  }, [text, level, isCenter]);
  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        onValuesChange={handleValueChange}
        disabled={disabled}
        initialValues={{ text, level }}
      >
        <Form.Item label="文本" name="text" required={true}>
          <Input placeholder="请输入文本" />
        </Form.Item>
        <Form.Item label="层级" name="level">
          <Select
            options={[
              { value: 1, text: 1 },
              { value: 2, text: 2 },
              { value: 3, text: 3 },
            ]}
          />
        </Form.Item>
        <Form.Item name="isCenter" valuePropName="checked">
          <Checkbox> 居中显示 </Checkbox>
        </Form.Item>
      </Form>
    </div>
  );
};
export default PropComponent;
