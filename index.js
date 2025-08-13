const BASE_URL = "https://v6.exchangerate-api.com/v6/3f2d0bcffc67a75e7949037b/pair/";

let dropDowns = document.querySelectorAll(".dropdown select");
let ExgBtn = document.querySelector("#ExgBtn");
let getAmt = document.querySelector("form input");
let from = document.querySelector(".from select");
let to = document.querySelector(".to select");
let msg = document.querySelector(".msg");
let switchBtn = document.querySelector(".switchBtn");


window.addEventListener("load", () => {
    from.value = "USD";
    to.value = "INR";
    FlagsChange(from);
    FlagsChange(to);
});


for (let select of dropDowns) {
    for (const code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = code;
        select.append(newOption);
    }
    select.addEventListener("change", (event) => {
        FlagsChange(event.target);
    });
}

let FlagsChange = (element) => {
    let CurrencyCode = element.value;
    let CounrtyCode = countryList[CurrencyCode];
    let flagImg = element.parentElement.querySelector("img");
    flagImg.src = `https://flagsapi.com/${CounrtyCode}/flat/64.png`;
}

let ExchangeRate = async () => {
    let amount = getAmt.value;
    if (getAmt.value === "" || getAmt.value <= 0) {
        getAmt.value = 1;
        amount = 1;
    }
    msg.innerText = 'Fetching Exchange rate';
    let sourceVal = from.value;
    let TargetVal = to.value;
    try {
        const URL = `${BASE_URL}${sourceVal}/${TargetVal}`;
        const response = await fetch(URL);
        const data = await response.json();
        let ExgRate = amount * data.conversion_rate;
        msg.innerText = `${amount} ${data.base_code} = ${ExgRate} ${data.target_code}`;
    } catch (error) {
        console.log("Something went wrong", error);
        msg.innerText = "Could no fetch the exchange rate";
    }
}

ExgBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    ExchangeRate();
});


let swapCountries = () => {
    let FromVal = from.value;
    let ToVal = to.value;

    from.value = ToVal;
    to.value = FromVal;

    let fromFlag = document.querySelector(".from img");
    let toFlag = document.querySelector(".to img");
    let temp;
    temp = fromFlag.src;
    fromFlag.src = toFlag.src;
    toFlag.src = temp;
}

switchBtn.addEventListener("click", () => {
    swapCountries();
});
