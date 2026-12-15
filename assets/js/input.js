function checkUserNumber() {
  const userInput = prompt("Введіть число:");

  if (userInput === null || userInput.trim() === "") {
    alert("Це не число");
    return;
  }

  const userNumber = Number(userInput);

  if (Number.isNaN(userNumber)) {
    alert("Це не число");
    return;
  }

  if (userNumber > 0) {
    alert("Додатнє");
  } else if (userNumber < 0) {
    alert("Від'ємне");
  } else {
    alert("Нуль");
  }
}

checkUserNumber();
