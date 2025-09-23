import * as React from 'react'
import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import Component from './Component'

test('默认属性', () => {
  render(<Component />)
  const element = screen.getByText('一行标题')
  expect(element).toBeInTheDocument()
})

test('属性设置', () => {
  render(<Component text="标题" level={2} isCenter={true} />)
  const element = screen.getByText('标题')
  expect(element).toBeInTheDocument()
  expect(element.matches('h2')).toBeTruthy()
  const style = element.style
  expect(style.textAlign).toBe('center')
})
