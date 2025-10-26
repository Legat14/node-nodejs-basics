import { join } from "node:path";
import { createReadStream, createWriteStream } from "node:fs";
import { rm, readFile } from "node:fs/promises";
import { createUnzip } from "node:zlib";
import { dirname } from "./dirname.js";

const decompress = async () => {
  const sourceFilePath = join(dirname, "files", "archive.gz");
  const resultFilePath = join(dirname, "files", "fileToCompress.txt");
  let fileContent;

  try {
    fileContent = await readFile(sourceFilePath);
  } catch (error) {}

  try {
    if (fileContent) {
      const input = createReadStream(sourceFilePath);
      const output = createWriteStream(resultFilePath);
      const unzip = createUnzip();

      input.on("error", (error) => {
        console.error(">>> Error >>>", error.message);
      });

      output.on("error", (error) => {
        console.error(">>> Error >>>", error.message);
      });

      unzip.on("error", (error) => {
        console.error(">>> Error >>>", error.message);
      });

      input.pipe(unzip).pipe(output);

      output.on("finish", () => {
        console.log(
          `>>> File ${sourceFilePath} was successfully decompressed to ${resultFilePath}`
        );
        rm(sourceFilePath)
          .catch((error) => {
            console.error(">>> Error >>>", error.message);
          })
          .then(() => {
            console.log(`>>> File ${sourceFilePath} was removed`);
          });
      });
    } else {
      throw new Error(
        `FS operation failed: file ${sourceFilePath} does not exist`
      );
    }
  } catch (error) {
    console.error(">>> Error >>>", error.message);
  }
};

await decompress();
