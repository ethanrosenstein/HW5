function addIntegers() {
  const entered1 = prompt("Enter the first integer:");
  const entered2 = prompt("Enter the second integer:");
  const divNode = document.getElementById("content");

  const num1 = parseInt(entered1);
  const num2 = parseInt(entered2);

  const errorSpan = document.createElement("span");
  errorSpan.style.color = "red";
  errorSpan.style.fontWeight = "bold";
  errorSpan.textContent = "Error! ";

  if (!Number.isInteger(num1) || !Number.isInteger(num2) || entered1.includes(".") || entered2.includes(".")) {
    divNode.appendChild(errorSpan);
    divNode.append(`You must enter integers. You entered "${entered1}" and "${entered2}". Try again.`);
    return;
  }

  const sumSpan = document.createElement("span");
  sumSpan.style.color = "red";
  sumSpan.style.fontWeight = "bold";
  sumSpan.textContent = num1 + num2;

  divNode.append(`${num1} + ${num2} = `);
  divNode.appendChild(sumSpan);
}
addIntegers();