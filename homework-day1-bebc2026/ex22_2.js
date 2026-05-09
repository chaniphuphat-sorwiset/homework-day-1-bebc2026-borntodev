import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Please enter your score: ", (input) => {
  const score = parseFloat(input);
  if (score > 100 || score < 0) {
    console.log("The input must be between 0 and 100. Please try again.");
  } else {
    if (score >= 90) {
      console.log("I got a grade 4");
    } else if (score >= 80) {
      console.log("I got a grade 3");
    } else if (score >= 70) {
      console.log("I got a grade 2");
    } else if (score >= 60) {
      console.log("I got a grade 1");
    } else {
      console.log("I got a grade 0");
    }
  }

  rl.close();
});
