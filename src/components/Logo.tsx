import React,{FC} from 'react'
import {Link} from 'react-router-dom'
import { Space,Typography } from 'antd'
import { FormOutlined } from '@ant-design/icons'
import styles from './Logo.module.scss'
const Logo:FC = () =>{
  const {Title} = Typography
  return (
    <div className={styles.container}>
      <Link to="/">
        <Space>          
          <Title>
            <FormOutlined />
              </Title>
          <Title level={1}>Lei问卷</Title>         
        </Space>
      </Link>
    </div>
  )
}
export default Logo