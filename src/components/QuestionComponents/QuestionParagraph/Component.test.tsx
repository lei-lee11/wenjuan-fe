import * as React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import Component from './Component'

test('默认属性', () => {
  render(<Component />)
  const element = screen.getByText('段落内容')
  expect(element).toBeInTheDocument()
})

test('属性设置', () => {
  render(<Component text="段落内容" isCenter={true} />)
  const span = screen.getByText('段落内容')
  expect(span).toBeInTheDocument()
  const p = screen.getByTestId('paragraph-container')
  expect(p).not.toBeNull()
  const style = p.style
  expect(style.textAlign).toBe('center')
})

test('换行', () => {
  render(<Component text={'描述1\n描述2'} />)
  const element = screen.getByText('描述1')
  expect(element).toBeInTheDocument()
  expect(element).toHaveTextContent('描述1')
  expect(element).not.toHaveTextContent('描述2')
})
