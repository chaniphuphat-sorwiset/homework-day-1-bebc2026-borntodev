// ให้รับข้อมูลผ่านทาง Input คะแนนของผู้เรียนเข้ามาทางคีบอร์ดหากได้คะแนนตั้งแต่ 90 คะแนนขึ้นไป จะได้เกรด 4
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Please enter your score: ", (input) => {
  const score = parseFloat(input);
  if (score >= 90) {
    console.log("I got a grade 4");
  }

  rl.close();
});
