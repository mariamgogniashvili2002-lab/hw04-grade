const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

console.log(`Score: ${score}`);
console.log(`Grade: ${grade}`);
console.log(`Result: ${result}`);

switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Very good job!");
    break;
  case "C":
    console.log("Good effort!");
    break;
  case "D":
    console.log("You can do better!");
    break;
  case "E":
    console.log("You passed!");
    break;
  case "F":
    console.log("Keep trying!");
    break;
  default:
    console.log("Invalid grade.");
}
