import { useSelector } from "react-redux";
import { stateType } from "../store";
function useGetComponentInfo() {
  const { componentList, selectedId } = useSelector(
    (state: stateType) => state.components.present,
  );
  const selectedComponent = componentList.find((c) => c.fe_id === selectedId);
  return {
    componentList,
    selectedId,
    selectedComponent,
  };
}
export default useGetComponentInfo;
