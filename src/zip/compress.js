import { join } from "node:path";
import { createReadStream, createWriteStream } from "node:fs";
import { readFile, rm } from "node:fs/promises";
import { createGzip } from "node:zlib";
import { dirname } from "./dirname.js";

const compress = async () => {
  const sourceFilePath = join(dirname, "files", "fileToCompress.txt");
  const resultFilePath = join(dirname, "files", "archive.gz");
  let fileContent;

  try {
    fileContent = await readFile(sourceFilePath);
  } catch (error) {}

  try {
    if (fileContent) {
      const input = createReadStream(sourceFilePath);
      const output = createWriteStream(resultFilePath);
      const gzip = createGzip();

      input.on("error", (error) => {
        console.error(">>> Error >>>", error.message);
      });

      output.on("error", (error) => {
        console.error(">>> Error >>>", error.message);
      });

      gzip.on("error", (error) => {
        console.error(">>> Error >>>", error.message);
      });

      input.pipe(gzip).pipe(output);

      output.on("finish", () => {
        console.log(
          `>>> File ${sourceFilePath} was successfully compressed to ${resultFilePath}`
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

await compress();
