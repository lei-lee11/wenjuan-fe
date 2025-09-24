import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import useGetUserInfo from './useGetUserInfo'
import { isLoginOrRegister, isNoNeedUserInfo, LIST_PATH, LOGIN_PATH } from '../router/index'
import { getToken } from '../utils/user-token'

function useNavPage(waitingUserData: boolean) {
  const { username } = useGetUserInfo()
  const { pathname } = useLocation()
  const nav = useNavigate()

  useEffect(() => {
    console.log('useNavPage useEffect 执行', {
      waitingUserData,
      username,
      hasToken: !!getToken(),
    })

    // 关键：等待用户数据加载完成
    if (waitingUserData) {
      console.log('useNavPage: 等待用户数据加载完成')
      return
    }

    // 检查是否已登录（通过 Redux 状态或 token）
    if (username || getToken()) {
      console.log('useNavPage: 用户已登录')
      if (isLoginOrRegister(pathname)) {
        nav(LIST_PATH)
      }
      return
    }

    // 未登录
    console.log('useNavPage: 用户未登录')
    if (isNoNeedUserInfo(pathname)) {
      console.log('useNavPage: 在无需登录的页面')
      return
    } else {
      console.log('useNavPage: 跳转到登录页')
      nav(LOGIN_PATH)
    }
  }, [waitingUserData, username, pathname])
}

export default useNavPage
