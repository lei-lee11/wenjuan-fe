import React,{FC} from "react";
import styles from './index.module.scss'
import useLoadQuestionData from "../../../hooks/useLoadQuestionData";
const Edit:FC = () => {
  const{loading,data}=useLoadQuestionData()
  return (
    <div className={styles.container}>
      <div >header</div>
      <div className={styles['content-wapper']}>
        <div className={styles.content}>
          <div className={styles.left}>Left</div>
          <div className={styles.main}>
            <div className={styles['canvas-wapper']}>
              <div style={{height:"900px"}}>
                huabu
              </div>
            </div>
          </div>
          <div className={styles.right}>Right</div>
        </div>
      </div>
    </div>
  )
}
export default Edit;