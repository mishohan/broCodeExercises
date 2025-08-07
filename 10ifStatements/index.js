//if statement = if a condition is true, execute some code, if not, do something else.

/*
let age;
age = window.prompt(`What is your age?`);
age = Number(age);

if(age >= 100){
    console.log("You're too Old to enter!");
    document.getElementById("text").textContent = "You're too Old to enter!";
}

else if(age >= 18){
    console.log("You are old enough to enter this site");
    document.getElementById("text").textContent = "You are old enough to enter this site";

}
else if(age > 0){
    console.log("You're too young to enter this site");
    document.getElementById("text").textContent = "You're too young to enter this site";
}
else if(age == 0){
    console.log("You can't enter. You just borned");
    document.getElementById("text").textContent = "You can't enter. You just borned";

}
else if(age < 0){
    console.log("Your age can't be less than zero");
    document.getElementById("text").textContent = "Your age can't be less than zero";

}
else{
    console.log("You must be 18+ to enter this site");
    document.getElementById("text").textContent = "You must be 18+ to enter this site";

}
*/

//ex2

const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const result = document.getElementById("result");
let age;

mySubmit.onclick = function(){
    age = myText.value;
    age = Number(age);

    if(age >= 100){
    console.log("You're too Old to enter!");
    result.textContent =`You're too Old to enter!`;
}

else if(age >= 18){
    console.log("You are old enough to enter this site");
    result.textContent =`You are old enough to enter this site`;
}
else if(age > 0){
    console.log("You're too young to enter this site");
    result.textContent =`You're too young to enter this site`;
}
else if(age == 0){
    console.log("You can't enter. You just borned");
    result.textContent =`You can't enter. You just borned`;
}
else if(age < 0){
    console.log("Your age can't be less than zero");
    result.textContent = `Your age can't be less than zero`;
}
else{
    console.log("You must be 18+ to enter this site");
    result.textContent =`ou must be 18+ to enter this site`;
}
}