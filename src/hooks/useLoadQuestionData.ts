import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import { getQuestionService } from "../services/question";
import { useRequest } from "ahooks";
function useLoadQuestionData(){ 
   const {id=''} = useParams()
  //   const[questionRes,setquestionRes]=useState<any>({});
  //   const[loading,setloading] = useState(true);
  //   useEffect(()=>{
  //     async function getQuestion(){
  //       const res = await getQuestionService(id);
  //       setquestionRes(res);
  //       setloading(false);
  //     }
  //     getQuestion();
  //   },[])
  //   return {questionRes,loading}
  async function load(){
    const data = await getQuestionService(id);
    return data
  }
  const {loading,data,error}=useRequest(load);
  return {loading,data,error}
}
export default useLoadQuestionData