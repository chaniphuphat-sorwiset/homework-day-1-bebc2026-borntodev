// โปรแกรมคำนวณว่า เราควรดื่มน้ำวันละเท่าไหร่ ? แล้วแสดงบนหน้าจอ
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Please enter your weight in kg: ", (input) => {
  const weight = parseFloat(input);
  const waterInMl = weight * 33;
  console.log(waterInMl);

  rl.close();
});
