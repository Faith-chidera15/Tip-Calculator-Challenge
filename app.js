"use strict";
const billInput = document.getElementById("bill-input");
const percent5 = document.getElementById("5%");
const percent10 = document.getElementById("10%");
const percent15 = document.getElementById("15%");
const percent25 = document.getElementById("25%");
const percent50 = document.getElementById("50%");
const custom = document.getElementById("custom");
const numberofPeople = document.getElementById("numberofpeople");
const tipAmount = document.getElementById("tipamount");
const totaltip = document.getElementById("tiptotal");
const reset = document.getElementById("reset");

console.log(
  billInput,
  percent5,
  percent10,
  percent15,
  percent25,
  percent50,
  custom,
  numberofPeople,
  tipAmount,
  totaltip,
  reset,
);

function calculattip(percent) {
  const bill = parseFloat(billInput.value);
  const people = parseInt(numberofPeople.value);
  if (!bill || !people || people === 0 / 100) return;
  const tiptotal = (bill * percent) / 100;
  const tipperson = tiptotal / people;
  const totalperperson = (bill + tiptotal) / people;
  tipAmount.textContent = "$" + tipperson.toFixed(2);
  totaltip.textContent = "$" + totalperperson.toFixed(2);
}
percent5.addEventListener("click", function () {
  calculattip(5);
});
percent10.addEventListener("click", function () {
  calculattip(10);
});
percent15.addEventListener("click", function () {
  calculattip(15);
});
percent25.addEventListener("click", function name(params) {
  calculattip(25);
});

percent50.addEventListener("click", function () {
  calculattip(50);
});

function resett() {
  billInput.value = "";
  numberofPeople.value = "";
  tipAmount.textContent = "$0.00";
  totaltip.textContent = "$0.00";
}
reset.addEventListener("click", resett);
