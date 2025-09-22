import React from "react";
import { render, screen } from "@testing-library/react";
import Component from "./Component";

test("默认属性", () => {
  render(<Component />);
  const element = screen.getByText("问卷标题");
  expect(element).toBeInTheDocument();
});
test("属性设置", () => {
  render(<Component title="标题" desc="描述" />);
  const element = screen.getByText("标题");
  expect(element).toBeInTheDocument();
  const element2 = screen.getByText("描述");
  expect(element2).toBeInTheDocument();
});

test("换行", () => {
  render(<Component desc={"描述1\n描述2"} />);
  const element = screen.getByText("描述1");
  expect(element).toBeInTheDocument();
  expect(element).toHaveTextContent("描述1");
  expect(element).not.toHaveTextContent("描述2");
});
