import process from "node:process";

const parseEnv = () => {
  const { env } = process;
  const rssEnvArray = Object.entries(env).reduce((accum, [key, value]) => {
    if (key.startsWith("RSS_")) {
      accum.push(`${key}=${value}`);
    }
    return accum;
  }, []);

  if (rssEnvArray.length === 0) {
    console.log(">>> RSS env variables >>> are absent");
  } else {
    console.log(">>> RSS env variables >>>", rssEnvArray.join("; "));
  }
};

parseEnv();
