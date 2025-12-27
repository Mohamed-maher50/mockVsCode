import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import VsCode from "./svg/VsCode";

const CodeBox = () => {
  const { clickedFile } = useSelector((state: RootState) => state.tabsFiles);

  return (
    <>
      {clickedFile.content && (
        <SyntaxHighlighter
          language="typescript"
          style={atomOneDark}
          customStyle={{
            maxHeight: "100vh",
            background: "transparent",
            height: "100%",
          }}
          showInlineLineNumbers={true}
          showLineNumbers={true}
        >
          {clickedFile.content}
        </SyntaxHighlighter>
      )}
      {!clickedFile.content && (
        <div className="h-full flex items-center justify-center">
          <VsCode width={400} height={400} />
        </div>
      )}
    </>
  );
};

export default CodeBox;
