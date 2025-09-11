import React,{FC} from "react";
import Logo from "../components/Logo";
import UserInfo from "../components/UserInfo";
import { Outlet } from "react-router-dom";
import { Layout } from "antd";
import styles from "./MainLayout.module.scss"
import useNavPage from "../hooks/useNavPage";
import useLoadUserData from "../hooks/useLoadUserData";
const { Header, Footer,  Content } = Layout;
const MainLayout:FC = () => {
  const {waitingUserData} = useLoadUserData()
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
        <Content className={styles.main}>
          {!waitingUserData && <Outlet/>}         
        </Content>
      </Layout>
    <Footer className={styles.footer}>footer</Footer>
   </Layout>
  )
}
export default MainLayout;