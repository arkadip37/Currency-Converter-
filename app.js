let URL = "https://v6.exchangerate-api.com/v6/5d76535bee11b2026fb3583e/pair/INR/USD";

let amount = document.querySelector("#amount-input");

let from = document.querySelector("#fromSelect");
let imgFrom = document.querySelector("#imgFrom");
console.log(imgFrom.src);

let swapIcon = document.querySelector(".fa-solid fa-arrow-right-arrow-left");

let to = document.getElementById("toSelect");
let imgTo = document.querySelector("#imgTo");

let msg = document.querySelector(".msg");

let submit = document.querySelector(".submitButton");

console.log(from.value);
console.log(to.value);
console.log(amount.textContent);


let getExchangeRate = async () => {
    let URL = `https://v6.exchangerate-api.com/v6/5d76535bee11b2026fb3583e/pair/${from.value}/${to.value}`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.conversion_rate;
    console.log(rate);
    let totalRate = rate * amount.value;
    console.log(totalRate)
    msg.textContent = `${amount.value}${from.value} = ${totalRate}${to.value}`;
}

submit.addEventListener("click", (e) => {
    e.preventDefault();
    getExchangeRate();
});

window.addEventListener("load" , () =>
 {
    getExchangeRate();
 })

