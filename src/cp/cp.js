import { join } from "node:path";
import { fork } from "node:child_process";
import { dirname } from "./dirname.js";

const spawnChildProcess = async (args) => {
  const scriptPath = join(dirname, "files", "script.js");

  console.log(">>> Enter: CLOSE to terminate the child process");

  fork(scriptPath, args);
};

// Put your arguments in function call to test this functionality
spawnChildProcess(/* [someArgument1, someArgument2, ...] */);
