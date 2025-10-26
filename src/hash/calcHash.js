import * as path from "node:path";
import { createReadStream } from "node:fs";
import { createHash } from "node:crypto";
import { dirname } from "./dirname.js";

const calculateHash = async () => {
  const filePath = path.join(dirname, "files", "fileToCalculateHashFor.txt");
  const hash = createHash("SHA256");
  const input = createReadStream(filePath);

  input.on("error", (error) => {
    console.error(">>> Error >>>", error.message);
  });

  hash.on("finish", () => {
    const data = hash.digest("hex");
    if (data) {
      console.log(">>> Result >>>", data);
    } else {
      console.error(">>> Error >>> Hash calculation failed");
    }
  });

  input.pipe(hash);
};

await calculateHash();
