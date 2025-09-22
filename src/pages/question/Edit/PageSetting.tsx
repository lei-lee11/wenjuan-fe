import React, { FC, useEffect } from "react";
import useGetPageInfo from "../../../hooks/useGetPageInfo";
import { Form, Input } from "antd";
import { useDispatch } from "react-redux";
import { resetPageInfo } from "../../../store/pageInfoReducer";
const PageSetting: FC = () => {
  const { title = "", desc = "", js = "", css = "" } = useGetPageInfo();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue({ title, desc, js, css });
  }, [title, desc, js, css]);
  function handleValueChange() {
    dispatch(resetPageInfo(form.getFieldsValue()));
  }
  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={{ title, desc, js, css }}
      onValuesChange={handleValueChange}
    >
      <Form.Item label="标题" name="title" required={true}>
        <Input placeholder="请输入标题" />
      </Form.Item>
      <Form.Item label="描述" name="desc">
        <Input.TextArea placeholder="请输入描述" />
      </Form.Item>
      <Form.Item label="JS" name="js">
        <Input.TextArea placeholder="请输入JS" />
      </Form.Item>
      <Form.Item label="CSS" name="css">
        <Input.TextArea placeholder="请输入CSS" />
      </Form.Item>
    </Form>
  );
};
export default PageSetting;
