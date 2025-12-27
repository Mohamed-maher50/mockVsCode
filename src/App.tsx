import "./App.css";
import CodeBox from "./components/CodeBox";
import FileComponent from "./components/FileComponent";
import OpenedFilesBar from "./components/OpenedFilesBar";

import { folderFiles } from "./constants/vsFiles";
import ResizablePanel from "./components/ResizablePanel";

function App() {
  return (
    <main className="h-screen bg-[#1a1a1a] flex ">
      <ResizablePanel
        LeftPanel={<FileComponent files={folderFiles} />}
        RightPanel={
          <>
            <OpenedFilesBar />
            <CodeBox />
          </>
        }
      />
    </main>
  );
}

export default App;
