import React, { FC, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Space, Form, Input } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { loginService } from '../services/user'
import { useRequest } from 'ahooks'
import { REGISTER_PATH } from '../router'
import { setToken } from '../utils/user-token'
import styles from './Login.module.scss'
import useLoadUserData from '../hooks/useLoadUserData'
const USERNAME_KEY = 'USERNAME'
const PASSWORD_KEY = 'PASSWORD'

function rememberUser(username: string, password: string) {
  localStorage.setItem(USERNAME_KEY, username)
  localStorage.setItem(PASSWORD_KEY, password)
}

function deleteUserFromStorage() {
  localStorage.removeItem(USERNAME_KEY)
  localStorage.removeItem(PASSWORD_KEY)
}

function getUserInfoFromStorage() {
  return {
    username: localStorage.getItem(USERNAME_KEY),
    password: localStorage.getItem(PASSWORD_KEY),
  }
}

const Login: FC = () => {
  const nav = useNavigate()

  const [form] = Form.useForm() // 第三方 hook

  useEffect(() => {
    const { username, password } = getUserInfoFromStorage()
    form.setFieldsValue({ username, password })
  }, [])

  const { run } = useRequest(
    async (username: string, password: string) => {
      const data = await loginService(username, password)
      return data
    },
    {
      manual: true,
      onSuccess(result) {
        const { token = '' } = result
        setToken(token) // 存储 token
        nav('/manage/list') // 导航到“我的问卷”
      },
    }
  )

  const onFinish = (values: any) => {
    const { username = '', password, remember } = values || {}
    console.log('zhixingle')
    run(username, password) // 执行 ajax

    if (remember) {
      rememberUser(username, password)
    } else {
      deleteUserFromStorage()
    }
  }
  return (
    <div className={styles.container}>
      <Space className={styles.form}>
        <Form form={form} name="login" initialValues={{ remember: true }} onFinish={onFinish}>
          <h1>Login</h1>
          <Form.Item
            name="username"
            rules={[
              { required: true, message: '请输入用户名' },
              {
                type: 'string',
                min: 6,
                max: 20,
                message: '字符长度在6-20之间',
              },
              {
                pattern: /^[a-zA-Z0-9_]+$/,
                message: '用户名只能包含字母、数字、下划线',
              },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input prefix={<LockOutlined />} placeholder="请输入密码" />
          </Form.Item>
          <Form.Item>
            <Button block type="primary" htmlType="submit">
              Log in
            </Button>
            or <a href={REGISTER_PATH}>Register now!</a>
          </Form.Item>
        </Form>
      </Space>
    </div>
  )
}
export default Login
