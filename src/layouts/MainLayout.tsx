import React, { FC } from 'react'
import Logo from '../components/Logo'
import UserInfo from '../components/UserInfo'
import { Outlet } from 'react-router-dom'
import { Layout } from 'antd'
import styles from './MainLayout.module.scss'
import useNavPage from '../hooks/useNavPage'
import useLoadUserData from '../hooks/useLoadUserData'
const { Header, Footer, Content } = Layout
const MainLayout: FC = () => {
  const { waitingUserData } = useLoadUserData()
  console.log('MainLayout - waitingUserData:', waitingUserData) // 添加调试信息
  useNavPage(waitingUserData)
  return (
    <Layout>
      <Header className={styles.header}>
        <div className={styles.left}>
          <Logo />
        </div>
        <div className={styles.right}>
          <UserInfo />
        </div>
      </Header>
      <Layout>
        <Content className={styles.main}>{!waitingUserData && <Outlet />}</Content>
      </Layout>
      <Footer className={styles.footer}>Lei问卷 &copy;2025-present.在线调研工具</Footer>
    </Layout>
  )
}
export default MainLayout
