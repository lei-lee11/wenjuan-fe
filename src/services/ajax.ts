import { message } from 'antd'
import {getToken} from '../utils/user-token'
import axios from 'axios'
import { get } from 'http';

const instance = axios.create({
  timeout: 10* 1000, 
});
//request拦截，添加token
instance.interceptors.request.use(
  config=>{
    const token = getToken();
    if(token){
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
  ,
  error=>{
    return Promise.reject(error);
  }
)
//response拦截，统一处理errno和msg
instance.interceptors.response.use(
  res=>{
    const resData = (res.data||{}) as ResType;
    const {errno,data, msg}= resData;
    if(errno !== 0){
      if(msg){
        message.error(msg);
      }
      throw new Error(msg);
    }
    return data as any;
  }
 )

export default instance;
export type ResType = {
  errno: number;
  data?: DataType;
  msg?: string; 
};
export type DataType = {
  [key: string]: any;
};