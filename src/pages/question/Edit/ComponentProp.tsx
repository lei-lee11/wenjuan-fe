import { FC } from "react";
import useGetComponentInfo from "../../../hooks/useGetComponentInfo";
import {
  getComponentConfByType,
  ComponentPropsType,
} from "../../../components/QuestionComponents";
import { useDispatch } from "react-redux";
import { changeComponentProps } from "../../../store/componentsReducer";
const ComponentProp: FC = () => {
  const dispatch = useDispatch();
  const { selectedComponent } = useGetComponentInfo();
  if (!selectedComponent) return null;
  const { type, props, isLocked } = selectedComponent;
  const ComponentConf = getComponentConfByType(type);
  if (!ComponentConf) return null;
  const { PropComponent } = ComponentConf;

  function changeProps(newProps: ComponentPropsType) {
    if (!selectedComponent) return null;
    const { fe_id, type, title } = selectedComponent;
    dispatch(changeComponentProps({ fe_id, type, title, props: newProps }));
  }
  return (
    <div>
      <PropComponent {...props} onChange={changeProps} disabled={isLocked} />
    </div>
  );
};
export default ComponentProp;
