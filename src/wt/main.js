import { cpus as osCpus } from "node:os";
import { join } from "node:path";
import { Worker } from "node:worker_threads";
import { dirname } from "./dirname.js";

const START_NUMBER = 10;

const performCalculations = async () => {
  const cpus = osCpus();
  const workerPath = join(dirname, "worker.js");

  console.log(">>> Your PC logical CPUs number is:", cpus.length);

  const workerPromises = cpus.map((_, index) => {
    return new Promise((resolve) => {
      const worker = new Worker(workerPath, {
        workerData: START_NUMBER + index,
      });

      worker.on("message", (data) => {
        resolve({ status: "resolved", data });
      });
      worker.on("error", () => {
        resolve({ status: "error", data: null });
      });
      worker.on("exit", (code) => {
        if (code !== 0) {
          resolve({ status: "error", data: null });
        }
      });
    });
  });

  const workerResults = await Promise.all(workerPromises);

  console.log(">>> All worker results >>>", workerResults);
};

await performCalculations();
