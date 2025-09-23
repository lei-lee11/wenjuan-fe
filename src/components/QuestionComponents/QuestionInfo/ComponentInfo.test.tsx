import * as React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import Component from './Component'

describe('QuestionInfo Component', () => {
  it('默认属性', () => {
    render(<Component />)
    const element = screen.getByText('问卷标题')
    expect(element).toBeInTheDocument()
  })

  it('属性设置', () => {
    render(<Component title="标题" desc="描述" />)
    const element = screen.getByText('标题')
    expect(element).toBeInTheDocument()

    const element2 = screen.getByText('描述')
    expect(element2).toBeInTheDocument()
  })

  it('换行', () => {
    render(<Component desc={'描述1\n描述2'} />)
    const element = screen.getByText('描述1')
    expect(element).toBeInTheDocument()
    expect(element).toHaveTextContent('描述1')
    // 注意：由于换行符的存在，描述2也应该在文档中
    const element2 = screen.getByText('描述2')
    expect(element2).toBeInTheDocument()
  })
})
