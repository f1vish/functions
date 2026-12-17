const SIDE_A = 3;
const SIDE_B = 4;
const SIDE_C = 5;

function isTrianglePossible(sideA = SIDE_A, sideB = SIDE_B, sideC = SIDE_C) {
  const validNumbersCheck =
    typeof sideA === "number" &&
    typeof sideB === "number" &&
    typeof sideC === "number" &&
    !Number.isNaN(sideA) &&
    !Number.isNaN(sideB) &&
    !Number.isNaN(sideC);

  if (!validNumbersCheck) {
    return false;
  }

  if (sideA <= 0 || sideB <= 0 || sideC <= 0) {
    return false;
  }

  return (
    sideA + sideB > sideC && sideA + sideC > sideB && sideB + sideC > sideA
  );
}

console.log(isTrianglePossible());
console.log(isTrianglePossible(1, 2, 10));
