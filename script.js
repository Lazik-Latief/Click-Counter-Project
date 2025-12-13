let number = 0; // variable to store count

const countText = document.getElementById("count");
const btn = document.getElementById("btn");
const btn1 = document.getElementById("btn-1");

const btn2 = document.getElementById("btn-2");
const btn3 = document.getElementById("btn-3");
const btn4 = document.getElementById("btn-4");
const btn5 = document.getElementById("btn-5");

const btn6 = document.getElementById("btn-6");
const btn7 = document.getElementById("btn-7");
const btn8 = document.getElementById("btn-8");

btn.addEventListener("click", function () {
  number = number + 1; // logic
  countText.textContent = number; // update UI
});

btn1.addEventListener("click", function () {
  number = number - 1; //minus 1 from number
  countText.textContent = number; //update UI
});

btn2.addEventListener("click", function () {
  number = number + 2; //add 2 to number
  countText.textContent = number; //update UI
});
btn3.addEventListener("click", function () {
  number = number + 10; //add 10 to number
  countText.textContent = number; //update UI
});

btn4.addEventListener("click", function () {
  number = number - 10; //minus 10 from number
  countText.textContent = number; //update UI
});

btn5.addEventListener("click", function () {
  number = number + 15; //add 15 to number
  countText.textContent = number; //update UI
});

btn6.addEventListener("click", function () {
  number = number + 30; //add 30 to number
  countText.textContent = number; //update UI
});

btn7.addEventListener("click", function () {
  number = number - 20; //remove 20 from number
  countText.textContent = number; //update UI
});

btn8.addEventListener("click", function () {
  number = number + 45; //add 45 to number
  countText.textContent = number; //update UI
});