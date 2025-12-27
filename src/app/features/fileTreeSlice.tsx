import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IFile } from "../../interfaces/index";
interface IClickedFile
  extends Omit<IFile, "ext" | "isOpen" | "isFolder" | "children"> {}

interface IOpenFiles extends IFile {}
export interface IFileTreeInitialState {
  openedFiles: IOpenFiles[];
  clickedFile: IClickedFile;
}
const initialState: IFileTreeInitialState = {
  openedFiles: [],
  clickedFile: {
    filename: "",
    content: "",
    id: "",
  },
};
const fileTreeSlice = createSlice({
  name: "fileTree",
  initialState,
  reducers: {
    setOpenedFiles: (state, action: PayloadAction<IFile[]>) => {
      state.openedFiles = action.payload;
    },
    appendToOpenedFiles: (state, action: PayloadAction<IFile>) => {
      state.openedFiles.push(action.payload);
    },
    setClickedFile: (state, action: PayloadAction<IClickedFile>) => {
      state.clickedFile = action.payload;
    },

    closeOpenedFile: (state, action: PayloadAction<IFile>) => {
      const openedFilesWithoutClosedFile = state.openedFiles.filter(
        (file) => file.id !== action.payload.id
      );
      state.openedFiles = openedFilesWithoutClosedFile;
      if (state.clickedFile.id === action.payload.id) {
        if (state.openedFiles.length > 0)
          state.clickedFile =
            openedFilesWithoutClosedFile[
              openedFilesWithoutClosedFile.length - 1
            ];
        else state.clickedFile = { filename: "", content: "", id: "" };
      }
    },
    closeAllOpenedTabs: (state) => {
      state.openedFiles = [];
      state.clickedFile = { filename: "", content: "", id: "" };
    },
    closeOtherTabs: (state, action: PayloadAction<IFile>) => {
      state.openedFiles = state.openedFiles.filter(
        (file) => file.id === action.payload.id
      );
    },
  },
});
export const {
  appendToOpenedFiles,
  setOpenedFiles,
  setClickedFile,
  closeOpenedFile,
  closeAllOpenedTabs,
  closeOtherTabs,
} = fileTreeSlice.actions;
export default fileTreeSlice.reducer;
