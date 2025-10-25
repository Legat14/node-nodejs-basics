import { join } from "node:path";
import { createReadStream } from "node:fs";
import { stdout } from "node:process";
import { dirname } from "./dirname.js";

const read = async () => {
  const filePath = join(dirname, "files", "fileToRead.txt");
  const input = createReadStream(filePath);

  input.on("error", (error) => {
    console.error(">>> Error >>>", error.message);
  });

  input.on("end", () => {
    console.log("\n>>> The stream is finished <<<");
    stdout.end();
  });

  input.pipe(stdout);
};

await read();
