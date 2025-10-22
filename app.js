let URL = "https://v6.exchangerate-api.com/v6/5d76535bee11b2026fb3583e/pair/INR/USD";
const API_KEY = "5d76535bee11b2026fb3583e";

let amountInput = document.querySelector("#amount-input");

let from = document.querySelector("#fromSelect");
let imgFrom = document.querySelector("#imgFrom");

let swapIcon = document.querySelector(".fa-solid fa-arrow-right-arrow-left");

let to = document.getElementById("toSelect");
let imgTo = document.querySelector("#imgTo");

let msg = document.querySelector(".msg");

let submit = document.querySelector(".submitButton");

async function getExchangeRate() {

    const amount = amountInput.value || 1;
    const fromCountry = from.value;
    const toCountry = to.value;
    let URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCountry}/${toCountry}`;

    msg.textContent = `Getting Exchange Rate`;

    try {
        const response = await fetch(URL);
        const data = await response.json();

        if (data.result === "success") {
            const rate = data.conversion_rate;
            console.log(rate);
            const convertedRate = (amount * rate).toFixed(2);

            msg.textContent = `${amount}${from.value} = ${convertedRate}${to.value}`;
        }
        else {
            msg.textContent = `Error fetching exchange rate`;
        }
    }
    catch (err) {
        msg.textContent = `Failed getting exchange rate`;
        console.error(`Error:`, err);
    }
}

submit.addEventListener("click", (e) => {
    e.preventDefault();
    getExchangeRate();
});

window.addEventListener("load", () => {
    getExchangeRate();
});


