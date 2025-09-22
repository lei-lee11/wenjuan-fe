import { FC, useEffect } from "react";
import { QuestionCheckboxPropsType } from "./interface";
import { Form, Input, Space, Button, Checkbox } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
const PropComponent: FC<QuestionCheckboxPropsType> = (
  props: QuestionCheckboxPropsType,
) => {
  const { title, isVertical, options, values, onChange, disabled } = props;
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue({ title, isVertical, options, values });
  }, [title, isVertical, options, values]);
  function handleValueChange() {
    if (onChange) {
      onChange(form.getFieldsValue());
    }
  }
  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ title, isVertical, options, values }}
        disabled={disabled}
        onValuesChange={handleValueChange}
      >
        <Form.Item
          label="标题"
          name="title"
          rules={[{ required: true, message: "请输入标题" }]}
        >
          <Input placeholder="请输入标题" />
        </Form.Item>
        <Form.Item label="选项">
          <Form.List name="options">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name }, index) => {
                  return (
                    <Space key={key} align="baseline">
                      <Form.Item
                        name={[name, "text"]}
                        rules={[
                          { required: true, message: "请输入选项文字" },
                          {
                            validator: (_, text) => {
                              const { options = [] } = form.getFieldsValue();
                              let num = 0;
                              options.forEach((item: any) => {
                                if (item.text === text) {
                                  num++;
                                }
                              });
                              if (num === 1) return Promise.resolve();
                              return Promise.reject(new Error("选项不能重复"));
                            },
                          },
                        ]}
                      >
                        <Input placeholder="请输入选项" />
                      </Form.Item>
                      {index > 1 && (
                        <MinusCircleOutlined onClick={() => remove(name)} />
                      )}
                    </Space>
                  );
                })}
                <Form.Item>
                  <Button
                    type="link"
                    onClick={() => add({ text: "", value: "" })}
                    icon={<PlusOutlined />}
                    block
                  >
                    {" "}
                    添加选项
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
        </Form.Item>
        <Form.Item name="isVertical" valuePropName="checked">
          <Checkbox>是否垂直</Checkbox>
        </Form.Item>
      </Form>
    </div>
  );
};
export default PropComponent;
