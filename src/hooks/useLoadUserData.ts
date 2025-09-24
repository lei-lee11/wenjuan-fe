import { useEffect, useState } from 'react'
import { useRequest } from 'ahooks'
import { useDispatch } from 'react-redux'
import { loginReducer } from '../store/userReducer'
import { getUserInfoService } from '../services/user'
import useGetUserInfo from '../hooks/useGetUserInfo'
import { useLocation } from 'react-router-dom'
import { getToken } from '../utils/user-token'

function useLoadUserData() {
  const [waitingUserData, setWaitingUserData] = useState(true)
  const dispatch = useDispatch()
  const location = useLocation()

  const { run } = useRequest(
    async () => {
      const data = await getUserInfoService()
      return data
    },
    {
      manual: true,
      onSuccess(result) {
        const { username = '', nickname = '' } = result
        dispatch(loginReducer({ username, nickname }))
      },
      onError(error) {
        setWaitingUserData(false)
      },
      onFinally() {
        setWaitingUserData(false)
      },
    }
  )

  const { username } = useGetUserInfo()

  useEffect(() => {
    setWaitingUserData(true)
    // 检查是否已有用户信息
    if (username && username.length > 0) {
      setWaitingUserData(false)
      return
    }

    console.log('准备执行 run()')
    if (!getToken()) {
      setWaitingUserData(false)
      return
    }
    run()
    console.log('run() 已调用')
  }, [username, location.pathname])

  return { waitingUserData }
}

export default useLoadUserData
