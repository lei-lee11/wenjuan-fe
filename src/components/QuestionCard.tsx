import React,{FC} from 'react';
import styles from './QuestionCard.module.scss'
type PropsType = {
      _id:string
      question:string
      ispublished:boolean
      isStarted:boolean
      answerCount:number
      createdDate:string
}
const QuestionCard:FC<PropsType>=(props: PropsType)=>{
  const {_id,question,ispublished,isStarted,answerCount,createdDate} = props;
  return(
    <div className={styles.container}>
      <div className={styles.title}>
        <div className={styles.left}>
          <a href="#">{question}</a>
        </div>
        <div className={styles.right}>
          {ispublished?<span style={{color:'green'}}>已发布</span>:<span style={{color:'red'}}>未发布</span>}
          &nbsp;
          <span>答卷:{answerCount}</span>
          &nbsp;
          <span>{createdDate}</span>
        </div>
      </div>
      <div className={styles['button-container']}>
        <div className={styles.left}>
          <button>编辑问卷</button>
          <button>统计问卷</button>
        </div>
        <div className={styles.right}>
          <button>标星</button>
          <button>复制</button>
          <button>删除</button>
        </div>
      </div>
    </div>
  )
}
export default QuestionCard