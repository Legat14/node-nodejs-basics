import * as path from "node:path";
import * as fs from "node:fs/promises";
import { dirname } from "./dirname.js";

const read = async () => {
  const filePath = path.join(dirname, "files", "fileToRead.txt");
  let fileContent;

  try {
    fileContent = await fs.readFile(filePath);
  } catch (error) {}

  try {
    if (!fileContent) {
      throw new Error(`FS operation failed: file ${filePath} doesn't exist`);
    } else {
      console.info(
        `>>> Reading result >>> File ${filePath} content: \n${fileContent}`
      );
    }
  } catch (error) {
    console.error(">>> Error >>>", error.message);
  }
};

await read();
