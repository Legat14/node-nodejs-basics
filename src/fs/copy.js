import * as path from "node:path";
import * as fs from "node:fs/promises";
import { dirname } from "./dirname.js";

const copy = async () => {
  const dirPath = path.join(dirname, "files");
  const copyDirPath = path.join(dirname, "files_copy");
  let dirContent, copyDirContent;

  try {
    dirContent = await fs.readdir(dirPath);
  } catch (error) {}

  try {
    copyDirContent = await fs.readdir(copyDirPath);
  } catch (error) {}

  try {
    if (!dirContent) {
      throw new Error(`FS operation failed: folder ${dirPath} doesn't exist`);
    }

    if (copyDirContent) {
      throw new Error(
        `FS operation failed: destination folder ${copyDirPath} already exists`
      );
    }

    await fs.cp(dirPath, copyDirPath, { recursive: true });
    console.info(`>>> Success >>> Folder ${dirPath} was successfully copied`);
  } catch (error) {
    console.error(">>> Error >>>", error.message);
  }
};

await copy();
