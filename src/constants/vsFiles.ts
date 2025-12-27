import { IFile } from "../interfaces";
import { v4 as uuidv4 } from "uuid";

export const folderFiles: IFile = {
  filename: "lib",
  isFolder: true,
  id: uuidv4(),
  children: [
    {
      filename: "styles",
      id: uuidv4(),
      isFolder: true,
      isOpen: true,
      children: [
        {
          id: uuidv4(),
          filename: "index.css",
          isFolder: false,
          ext: ".css",
          isOpen: true,
          content: `import { FC } from "react";
import { IFile } from "../interfaces";
import { useDispatch } from "react-redux";
import { closeOpenedFile, setClickedFile } from "../app/features/fileTreeSlice";
import filesIcons from "../constants/FilesIcon";
import File from "./svg/File";
import { X } from "lucide-react";

interface IFileTab extends IFile {
  isActive: boolean;
}
const FileTab: FC<IFileTab> = (file) => {
  const dispatch = useDispatch();
  const handleCloseClick = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    dispatch(closeOpenedFile(file));
    e.stopPropagation();
  };
  const handleOnClickTab = () => dispatch(setClickedFile(file));

  const IconTab = file.ext ? filesIcons[file.ext] : File;
  return (
    <div
      onClick={handleOnClickTab}
      className={ border-t-4   \${
        file.isActive ? "border-t-blue-500" : "border-t-transparent"
      } text-gray-300 gap-1 h-full py-2 cursor-pointer  shadow-sm border rounded-sm px-3 border-gray-800 bg-[#1a1a1a] flex items-center}
    >
      <IconTab />
      <span className="mr-1">{file.filename}</span>
      <X
        className="w-5 cursor-pointer p-1 hover:bg-gray-700 rounded-md duration-300"
        onClick={handleCloseClick}
      />
    </div>
  );
};

export default FileTab;`,
        },
        {
          id: uuidv4(),
          filename: "index.html",
          ext: ".html",
          isFolder: false,
          isOpen: false,
          content: "hello maher",
        },
        {
          id: uuidv4(),
          filename: "index.js",
          ext: ".js",
          isFolder: false,
          isOpen: false,
          content: "how are you maher than you are ma ha ha ",
        },
      ],
    },
  ],
};
