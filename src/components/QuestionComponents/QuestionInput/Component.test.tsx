import * as React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import Component from './Component'

test('默认属性', () => {
  render(<Component />)
  const p = screen.getByText('输入框标题')
  expect(p).toBeInTheDocument()
  const input = screen.getByPlaceholderText('请输入...')
  expect(input).toBeInTheDocument()
})
test('属性设置', () => {
  render(<Component title="title" placeholder="1123" />)
  const p = screen.getByText('title')
  expect(p).toBeInTheDocument()
  const input = screen.getByPlaceholderText('1123')
  expect(input).toBeInTheDocument()
})
