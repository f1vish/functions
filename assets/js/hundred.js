const DIVIDEND = 100; // зробив щоб можна було поставити інше число

function isDivisorOfNum(divisor, dividend = DIVIDEND) {

  if (typeof divisor !== "number" || Number.isNaN(divisor) || divisor === 0) {
    return false;
  }

  return dividend % divisor === 0;
}

const DIVISOR_1 = 25;
const DIVISOR_2 = 30;

console.log(isDivisorOfNum(DIVISOR_1));
console.log(isDivisorOfNum(DIVISOR_2));
