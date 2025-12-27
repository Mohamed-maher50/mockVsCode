import FileTab from "./FileTab";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../app/store";
// import * as ContextMenu from "./shared/DropMenu";
import {
  closeAllOpenedTabs,
  closeOpenedFile,
  closeOtherTabs,
} from "../app/features/fileTreeSlice";
import { IFile } from "../interfaces";
import { Fragment } from "react/jsx-runtime";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "./shared/ui/context-menu";

const OpenedFilesBar = () => {
  const { openedFiles, clickedFile } = useSelector(
    (state: RootState) => state.tabsFiles
  );

  const dispatch = useDispatch();
  const closeTabHandler = (file: IFile) => {
    dispatch(closeOpenedFile(file));
  };
  return (
    <div className="flex resize min-h-9 bg-black ">
      {openedFiles.map((file) => {
        return (
          <ContextMenu>
            <ContextMenuTrigger>
              <FileTab
                {...file}
                key={file.id}
                isActive={file.id === clickedFile.id}
              />
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem onClick={() => closeTabHandler(file)}>
                {" "}
                Close Tab
              </ContextMenuItem>
              <ContextMenuItem onClick={() => dispatch(closeAllOpenedTabs())}>
                Close All Tabs
              </ContextMenuItem>

              <ContextMenuItem onClick={() => dispatch(closeOtherTabs(file))}>
                Close Other Tabs
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        );
      })}
    </div>
  );
};

export default OpenedFilesBar;
