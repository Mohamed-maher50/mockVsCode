import { ExtensionsTypes } from "../constants/FilesIcon";

export interface IFileComponent {
  filename: string;
  className?: string;
  children?: IFileComponent[];
  isFolder: boolean;
}
export interface IFile {
  id: string;
  filename: string;
  isFolder: boolean;
  children?: Array<IFile>;
  ext?: ExtensionsTypes;
  isOpen?: boolean;
  content?: string;
}
