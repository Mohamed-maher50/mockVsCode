import { FC, useState } from "react";
import File from "./svg/File";
import { IFile } from "../interfaces";
import { ChevronRight } from "lucide-react";
import Folder, { OpenedFolder } from "./svg/Folder";
import FilesIcon from "../constants/FilesIcon";
import { useDispatch, useSelector } from "react-redux";
import { setClickedFile, setOpenedFiles } from "../app/features/fileTreeSlice";
import { RootState } from "../app/store";
import { isObjectExists } from "../utils/functions";

interface IFileComponent {
  files: IFile;
}
const FileComponent: FC<IFileComponent> = ({ files }) => {
  const [isFolderOpen, setIsFolderOpen] = useState(true);
  const folderIcon = isFolderOpen ? <Folder /> : <OpenedFolder />;
  const FileIcon = files.ext ? FilesIcon[files.ext] : File;
  const folderOrFileIcon = files.isFolder ? (
    <>
      <ChevronRight
        className={` ${isFolderOpen && "rotate-90"} duration-300`}
      />
      {folderIcon}
    </>
  ) : (
    <FileIcon />
  );
  const dispatch = useDispatch();
  const { openedFiles } = useSelector((state: RootState) => state.tabsFiles);
  const toggleFolder = () => files.isFolder && setIsFolderOpen(!isFolderOpen);
  const fileOnClick = (file: IFile) => {
    if (!isObjectExists(openedFiles, file.id))
      dispatch(setOpenedFiles([...openedFiles, file]));
    dispatch(setClickedFile(file));
  };

  return (
    <div className={` ml-2 cursor-pointer my-1 text-md  gap-1 text-gray-400 `}>
      <div
        onClick={files.isFolder ? toggleFolder : () => fileOnClick(files)}
        className="flex items-center"
      >
        {folderOrFileIcon}
        <span className="text-gray-300 ml-1">{files.filename}</span>
      </div>
      {isFolderOpen && (
        <div className="flex ml-2 flex-col">
          {files.children &&
            files.children.map((child) => (
              <FileComponent files={child} key={child.id} />
            ))}
        </div>
      )}
    </div>
  );
};

export default FileComponent;
