import { FC, useEffect } from "react";
import { QuestionInfoPropsType, QuestionInfoDefaultProps } from "./interface";
import { Form, Input } from "antd";

const PropComponent: FC<QuestionInfoPropsType> = (
  props: QuestionInfoPropsType,
) => {
  const { title = "", desc = "", onChange, disabled } = props;
  const [form] = Form.useForm();
  const handleValueChange = () => {
    if (onChange) {
      onChange(form.getFieldsValue());
    }
  };
  useEffect(() => {
    form.setFieldsValue({ title, desc });
  }, [title, desc]);
  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ title, desc }}
        disabled={disabled}
        onValuesChange={handleValueChange}
      >
        <Form.Item label="标题" name="title">
          <Input placeholder="请输入标题" />
        </Form.Item>
        <Form.Item label="描述" name="desc">
          <Input.TextArea placeholder="请输入描述" />
        </Form.Item>
      </Form>
    </div>
  );
};
export default PropComponent;
