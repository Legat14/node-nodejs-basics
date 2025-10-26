import { Transform } from "node:stream";
import { stdin, stdout } from "node:process";

class ReverseInputTransform extends Transform {
  _transform(chunk, _, callback) {
    try {
      const result = chunk.toString().split("").reverse().join("");
      this.push("\nYour reversed text:" + result + "\n\n");
      callback();
    } catch (error) {
      callback(error);
    }
  }
}

const transform = async () => {
  const reverseInputTransform = new ReverseInputTransform();

  console.log(
    ">>> Please enter text to transform (Press Enter to accept and reverse text, Ctrl + C to finish) <<<\n"
  );

  stdin.pipe(reverseInputTransform).pipe(stdout);
};

await transform();
