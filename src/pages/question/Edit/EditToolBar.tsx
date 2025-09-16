import React, {FC} from 'react';
import {Button,Space,Tooltip} from 'antd';
import { useDispatch } from 'react-redux';
import { deleteComponent,HideComponent,CopySelectedComponent,PasteCopiedComponent,toggleSelectedComponentLock } from '../../../store/componentsReducer'
import { BlockOutlined, CopyOutlined, DeleteOutlined, EyeInvisibleOutlined,LockOutlined } from '@ant-design/icons';
import useGetComponentInfo from '../../../hooks/useGetComponentInfo'
const EditToolBar:FC = () => { 
  const dispatch=useDispatch()
  const {selectedId}=useGetComponentInfo()
  function handleDelete(){
    dispatch(deleteComponent())
  }
  function handleHide(){
    dispatch(HideComponent({fe_id:selectedId,isHidden:true}))
  }
  function handleCopy(){
    dispatch(CopySelectedComponent());
  }
  function handlePaste(){
    dispatch(PasteCopiedComponent());
  }
  function handleLock(){
    dispatch(toggleSelectedComponentLock());
  }
  return (
    <Space>
      <Tooltip title='删除选中组件'> 
        <Button shape='circle' icon={<DeleteOutlined/>} onClick={handleDelete}></Button>
      </Tooltip>

      <Tooltip title='隐藏选中组件'> 
        <Button shape='circle' icon={<EyeInvisibleOutlined/>} onClick={handleHide}></Button>
      </Tooltip> 
       <Tooltip title='复制选中组件'> 
        <Button shape='circle' icon={<CopyOutlined/>} onClick={handleCopy}></Button>
      </Tooltip>
       <Tooltip title='粘贴选中组件'> 
        <Button shape='circle' icon={<BlockOutlined/>} onClick={handlePaste}></Button>
      </Tooltip>
       <Tooltip title='锁定选中组件'> 
        <Button shape='circle' icon={<LockOutlined/>} onClick={handleLock}></Button>
      </Tooltip>
    </Space>
  )
}
export default EditToolBar;