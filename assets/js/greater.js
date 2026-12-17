function getMaxValue(num1, num2) {
  if (typeof num1 !== typeof num2 || num1 === num2) {
    return null;
  }

  return num1 > num2 ? num1 : num2;
}

const FIRST_NUMBER = 10;
const SECOND_NUMBER = 50;
const STRING_NUMBER = "50";

console.log(getMaxValue(FIRST_NUMBER, SECOND_NUMBER));
console.log(getMaxValue(SECOND_NUMBER, SECOND_NUMBER));
console.log(getMaxValue(FIRST_NUMBER, STRING_NUMBER)); // null
