import { ReactNode } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";

interface IProps {
  defaultLayout?: number[] | undefined;
  LeftPanel: ReactNode;
  RightPanel: ReactNode;
}
const ResizablePanel = ({
  defaultLayout = [33, 67],
  LeftPanel,
  RightPanel,
}: IProps) => {
  const onLayout = (sizes: number[]) => {
    document.cookie = `react-resizable-panels:layout=${JSON.stringify(sizes)}`;
  };
  return (
    <PanelGroup
      direction="horizontal"
      autoSaveId={"vsLayout"}
      onLayout={onLayout}
    >
      <Panel defaultSize={defaultLayout[0]}>{LeftPanel}</Panel>
      <PanelResizeHandle className="bg-[#2f2f2f] w-px" />
      <Panel defaultSize={defaultLayout[1]}>{RightPanel}</Panel>
    </PanelGroup>
  );
};

export default ResizablePanel;
