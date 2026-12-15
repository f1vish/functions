function getMaxValue(num1, num2) {
  if (typeof num1 !== typeof num2) { // ми ще не проходили оператор typeof на уроках, але я його тут використав
    return null;
  }

  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}

const FIRST_NUMBER = 10;
const SECOND_NUMBER = 50;
const STRING_NUMBER = "50";

console.log(getMaxValue(FIRST_NUMBER, SECOND_NUMBER)); // 50
console.log(getMaxValue(FIRST_NUMBER, STRING_NUMBER)); // null
