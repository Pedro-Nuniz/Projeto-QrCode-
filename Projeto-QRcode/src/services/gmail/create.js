import chalk from "chalk";
import handle from "./handle.js";

async function createGmail() {
  console.log(chalk.green("gmail"));
  const email = await handle();
  console.log(email);
}

export default createGmail;