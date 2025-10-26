import * as path from "node:path";
import * as fs from "node:fs/promises";
import { dirname } from "./dirname.js";

const list = async () => {
  const dirPath = path.join(dirname, "files");
  let dirContent;

  try {
    dirContent = await fs.readdir(dirPath);
  } catch (error) {}

  try {
    if (!dirContent) {
      throw new Error(`FS operation failed: folder ${dirPath} doesn't exist`);
    }

    if (dirContent.length === 0) {
      console.info(`>>> Reading result >>> Folder ${dirPath} is empty`);
    } else {
      const result = dirContent.join(", ");
      console.info(
        `>>> Reading result >>> Folder ${dirPath} contains files: ${result}`
      );
    }
  } catch (error) {
    console.error(">>> Error >>>", error.message);
  }
};

await list();
