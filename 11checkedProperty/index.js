const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterBtn = document.getElementById("masterBtn");
const payPalBtn = document.getElementById("payPalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const payResult = document.getElementById("payResult");

mySubmit.onclick = function(){
    if(myCheckBox.checked){
        subResult.textContent = `You're subscribed!`;
    }
    else{
        subResult.textContent = `You're not subscribed.`;
    }

    if(visaBtn.checked){
        payResult.textContent = `You're paying with Visa.`;
    }
    else if(masterBtn.checked){
        payResult.textContent = `You're paying with MasterCard.`;
    }
    else if(payPalBtn.checked){
        payResult.textContent = `You're paying with payPal.`;
    }
    else{
        payResult.textContent = `You must select a payment type.`;
    }
}