import React,{FC,useState} from 'react'
import QuestionCard from '../components/QuestionCard'
import styles from './List.module.scss'
const List:FC = () =>{
  const[questionList,setQuestionList] = useState([
    {
      _id:'q1',
      question:'question1',
      ispublished:true,
      isStarted:true,
      answerCount:10,
      createdDate:'2021-01-01'
    },
    {
      _id:'q2',
      question:'question2',
      ispublished:false,
      isStarted:true,
      answerCount:5,
      createdDate:'2021-01-01'
    },
    {
      _id:'q3',
      question:'question3',
      ispublished:true,
      isStarted:true,
      answerCount:4,
      createdDate:'2021-01-01'
    }
  ])
  return(
    <>
    <div className={styles.header}>
      <div className={styles.left}>
        <h3>我的问卷</h3>
      </div>
      <div className={styles.right}>
        （搜索框）
      </div>
    </div>
    <div className={styles.content}>
      {
        questionList.map(ques=>{
        return <QuestionCard key={ques._id} {...ques}/>
        }) 
      }
    </div>
    <div className={styles.footer}>footer</div>
    </>
  )
}
export default List