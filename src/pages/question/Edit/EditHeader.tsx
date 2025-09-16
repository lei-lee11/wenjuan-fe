import React, { FC } from 'react'
import { Button,Typography,Space } from 'antd'
import { useNavigate } from 'react-router-dom'
import styles from './EditHeader.module.scss'
import { LeftOutlined } from '@ant-design/icons'
import EditToolBar from './EditToolBar'
const EditHeader: FC=()=>{
  const navigate=useNavigate()
  const{Title}=Typography
  return (
   <div className={styles['header-wapper']}>
      <div className={styles.header}>
        <div className={styles.left}>
          <Space>
            <Button className={styles.back} type='link' icon={<LeftOutlined/>} onClick={()=>{navigate(-1)}}>返回</Button>
            <Title>问卷标题</Title>
          </Space>         
        </div>
        <div className={styles.main}>
          <EditToolBar />
        </div>
        <div className={styles.right} >
          <Space>
            <Button >保存</Button>
            <Button type='primary'>发布</Button>
          </Space>
        </div>
      </div>
   </div>
  )
}
export default EditHeader