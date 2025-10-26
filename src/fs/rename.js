import * as path from "node:path";
import * as fs from "node:fs/promises";
import { dirname } from "./dirname.js";

const rename = async () => {
  const oldPath = path.join(dirname, "files", "wrongFilename.txt");
  const newPath = path.join(dirname, "files", "properFilename.md");
  let oldFileContent, newFileContent;

  try {
    oldFileContent = await fs.readFile(oldPath);
  } catch (error) {}

  try {
    newFileContent = await fs.readFile(newPath);
  } catch (error) {}

  try {
    if (!oldFileContent) {
      throw new Error(`FS operation failed: file ${oldPath} doesn't exist`);
    }

    if (newFileContent) {
      throw new Error(`FS operation failed: file ${newPath} already exists`);
    }

    await fs.rename(oldPath, newPath);
    console.info(
      `>>> Success >>> File ${oldPath} was successfully renamed to ${newPath}`
    );
  } catch (error) {
    console.error(">>> Error >>>", error.message);
  }
};

await rename();
