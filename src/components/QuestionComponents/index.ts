import type { FC } from "react";
import QuestionInputConf,{ QuestionInputPropsType } from "./QuestionInput";
import QuestionTitleConf,{ QuestionTitlePropsType } from "./QuestionTitle";
import QuestionParagraphConf,{ QuestionParagraphPropsType } from "./QuestionParagraph";
import QuestionInfoConf,{ QuestionInfoPropsType } from "./QuestionInfo";
import QuestionTextAreaConf,{ QuestionTextAreaPropsType } from "./QuestionTextArea";
import QuestionRadioConf,{ QuestionRadioPropsType } from "./QuestionRadio";
import QuestionCheckboxConf,{ QuestionCheckboxPropsType } from "./QuestionCheckbox";
//各个组件的type
export type ComponentPropsType=QuestionInputPropsType&QuestionTitlePropsType
                                &QuestionParagraphPropsType&QuestionInfoPropsType
                                &QuestionTextAreaPropsType&QuestionRadioPropsType
                                &QuestionCheckboxPropsType;
//组件的配置
export type ComponentInfoType={
  title:string;
  type:string;
  Component:FC <ComponentPropsType>
  PropComponent:FC <ComponentPropsType>
  defaultProps:ComponentPropsType;
}
//全部组件配置的列表

const componentConfList:Array<ComponentInfoType>=[
  QuestionInputConf,
  QuestionTitleConf,
  QuestionParagraphConf,
  QuestionInfoConf,
  QuestionTextAreaConf,
  QuestionRadioConf,
  QuestionCheckboxConf 
]
//根据type获取组件的配置
export const getComponentConfByType=(type:string)=>{
  return componentConfList.find(conf=>conf.type===type);
}

//组件分组
export const componentConfGroup=[
  {
    groupId:"textGroup",
    groupName:"文本显示",
    components:[
      QuestionTitleConf,
      QuestionParagraphConf,
      QuestionInfoConf
    ]
  },
  {
    groupId:"inputGroup",
    groupName:"用户输入",
    components:[
      QuestionInputConf,
      QuestionTextAreaConf,
      QuestionRadioConf,
      QuestionCheckboxConf
    ]
  }
]
  