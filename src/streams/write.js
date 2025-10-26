import { join } from "node:path";
import { createWriteStream } from "node:fs";
import { stdin } from "node:process";
import { dirname } from "./dirname.js";

const write = async () => {
  const filePath = join(dirname, "files", "fileToWrite.txt");
  const output = createWriteStream(filePath);

  console.log(
    ">>> Please enter text to write to the file (Press Enter to accept and write text, Ctrl + C to finish) <<<"
  );

  stdin.pipe(output);
};

await write();
