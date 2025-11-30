// main.js

let counter = document.getElementById('count');
let incrementBtn = document.getElementById('increment');
let decrementBtn = document.getElementById('decrement');
let resetBtn = document.getElementById('reset');

let count = 0;

function increment() {
    count++;
    counter.innerHTML = count;
}

function decrement() {
    count--;
    counter.innerHTML = count;
}

function reset() {
    count = 0;
    counter.innerHTML = count;
}

function initializeCounter() {
    counter.innerHTML = count;
}

initializeCounter();
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
resetBtn.addEventListener('click', reset);
