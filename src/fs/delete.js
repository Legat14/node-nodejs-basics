import * as path from "node:path";
import * as fs from "node:fs/promises";
import { dirname } from "./dirname.js";

const remove = async () => {
  const filePath = path.join(dirname, "files", "fileToRemove.txt");
  let fileContent;

  try {
    fileContent = await fs.readFile(filePath);
  } catch (error) {}

  try {
    if (fileContent) {
      await fs.rm(filePath);
      console.info(`>>> Success >>> File ${filePath} was successfully deleted`);
    } else {
      throw new Error(`FS operation failed: file ${filePath} doesn't exist`);
    }
  } catch (error) {
    console.error(">>> Error >>>", error.message);
  }
};

await remove();
