let number = 0; // variable to store count

const countText = document.getElementById("count");
const btn = document.getElementById("btn");
const btn1 = document.getElementById("btn-1");

const btn2 = document.getElementById("btn-2");
const btn3 = document.getElementById("btn-3");
const btn4 = document.getElementById("btn-4");
const btn5 = document.getElementById("btn-5");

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
