import * as path from "node:path";
import * as fs from "node:fs/promises";
import { dirname } from "./dirname.js";

const create = async () => {
  const filePath = path.join(dirname, "files", "fresh.txt");
  let fileContent;

  try {
    fileContent = await fs.readFile(filePath);
  } catch (error) {}

  try {
    if (!fileContent) {
      try {
        await fs.appendFile(filePath, "I am fresh and young");
        console.info(
          `>>> Success >>> File ${filePath} was successfully created`
        );
      } catch (error) {
        console.error(error.message);
      }
    } else {
      throw new Error(`FS operation failed: file ${filePath} already exists`);
    }
  } catch (error) {
    console.error(">>> Error >>>", error.message);
  }
};

await create();
