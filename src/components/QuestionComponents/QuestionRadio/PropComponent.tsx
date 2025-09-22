import { FC, useEffect } from "react";
import { QuestionRadioPropsType } from "./interface";
import { Button, Checkbox, Form, Input, Select, Space } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { nanoid } from "@reduxjs/toolkit";
const PropComponent: FC<QuestionRadioPropsType> = (
  props: QuestionRadioPropsType,
) => {
  const { title, options = [], isVertical, value, onChange, disabled } = props;
  const [form] = Form.useForm();
  useEffect(() => {
    form.setFieldsValue({ title, options, isVertical, value });
  }, [title, options, isVertical, value]);
  function handleValueChange() {
    if (onChange) {
      const newValues = form.getFieldsValue();
      if (newValues.value) {
        newValues.options = newValues.options.filter(
          (opt: any) => !(opt.text === ""),
        );
      }
      const { options = [] } = newValues;
      options.forEach((opt: any) => {
        if (opt.value) return;
        opt.value = nanoid(5);
      });
      onChange(form.getFieldsValue());
    }
  }
  return (
    <div>
      <Form
        layout="vertical"
        initialValues={{ title, options, isVertical, value }}
        disabled={disabled}
        form={form}
        onValuesChange={handleValueChange}
      >
        <Form.Item
          label="标题"
          name="title"
          rules={[{ required: true, message: "请输入标题" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="选项">
          <Form.List name="options">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name }, index) => {
                  return (
                    <Space key={key}>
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
                        <Input placeholder="选项文字" />
                      </Form.Item>

                      {index > 1 && (
                        <MinusCircleOutlined onClick={() => remove(name)} />
                      )}
                    </Space>
                  );
                })}
                {/* 添加选项 */}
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
        <Form.Item label="默认选中" name="value">
          <Select
            options={options.map(({ value, text }) => ({ value, label: text }))}
          ></Select>
        </Form.Item>
        <Form.Item name="isVertical" valuePropName="checked">
          <Checkbox>是否垂直</Checkbox>
        </Form.Item>
      </Form>
    </div>
  );
};
export default PropComponent;
