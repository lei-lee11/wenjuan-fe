import React, { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ManageLayout from '../layouts/ManageLayout'
import QuestionLayout from '../layouts/QuestionLayout'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import Login from '../pages/Login'
import List from '../pages/manage/List'
import Trash from '../pages/manage/Trash'
import Star from '../pages/manage/Star'
import Register from '../pages/Register'

//体积过大，采用路由懒加载
// import Stat from "../pages/question/Stat";
// import Edit from "../pages/question/Edit";

const Edit = lazy(() => import('../pages/question/Edit'))
const Stat = lazy(() => import('../pages/question/Stat'))

const router = createBrowserRouter([
  {
    path: 'question',
    element: <QuestionLayout />,
    children: [
      {
        path: 'edit/:id',
        element: <Edit />,
      },
      {
        path: 'stat/:id',
        element: <Stat />,
      },
    ],
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      },
      {
        path: 'manage',
        element: <ManageLayout />,
        children: [
          {
            path: 'list',
            element: <List />,
          },
          {
            path: 'trash',
            element: <Trash />,
          },
          {
            path: 'star',
            element: <Star />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
export default router
//将上述路由地址用变量标注
export const LOGIN_PATH = '/login'
export const HOME_PATH = '/'
export const REGISTER_PATH = '/register'
export const MANAGE_PATH = '/manage'
export const LIST_PATH = '/manage/list'
export const TRASH_PATH = '/manage/trash'
export const STAR_PATH = '/manage/staR'
export const QUESTION_STAT_PATH = '/question/stat'
export const QUESTION_EDIT_PATH = '/question/edit'
export const QUESTION_PATH = '/question'
export function isLoginOrRegister(pathname: string) {
  if ([LOGIN_PATH, REGISTER_PATH].includes(pathname)) return true
  return false
}

export function isNoNeedUserInfo(pathname: string) {
  if ([HOME_PATH, LOGIN_PATH, REGISTER_PATH].includes(pathname)) return true
  return false
}
