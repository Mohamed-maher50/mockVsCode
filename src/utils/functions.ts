import { IFile } from "../interfaces";

export const isObjectExists = (files: IFile[], id: string) =>
  files.some((file) => file.id === id);
