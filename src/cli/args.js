import process from "node:process";

const parseArgs = () => {
  const args = process.argv.slice(2);
  const parsedArgs = [];
  args.forEach((arg, index) => {
    if (arg.startsWith("--")) {
      const argAlias = arg.replace("--", "");
      const argValueIndex = index + 1;
      const argValue =
        args[argValueIndex] && !args[argValueIndex].startsWith("--")
          ? args[argValueIndex]
          : undefined;
      parsedArgs.push(`${argAlias} is ${argValue}`);
    }
  });
  console.log(parsedArgs.join(", "));
};

parseArgs();
