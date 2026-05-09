import readline from "readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function main() {
  const x = await rl.question("x=\n");
  const y = await rl.question("y=\n");

  console.log(Number(x) + Number(y));

  rl.close();
}

main();
