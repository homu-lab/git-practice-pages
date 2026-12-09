const btn = document.getElementById("btn");
const reset = document.getElementById("reset");
const countText = document.getElementById("count");

let count = 0;

btn.addEventListener("click", () => {
    count++;
    countText.textContent = `${count} 回`;
});

reset.addEventListener("click", () => {
    count = 0;
    countText.textContent = `${count} 回`;
});