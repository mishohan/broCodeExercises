//Randomm Number Generator

//ex01
let randomNum = Math.random() * 100 + 1; //random() generates a random number between 0 and 1
randomNum = Math.floor(randomNum); //outputs just the decimal portion

console.log(randomNum); 

const min = 50;
const max = 100;

let rand = Math.floor(Math.random()*(max - min) + min); //generates a random number between 100 and 50
console.log(rand);



//look html
//ex2
/*
const myButton = document.getElementById("myButton");
const myLabel = document.getElementById("myLabel");
const mini = 1;
const maxi = 6;
let randd;

myButton.onclick = function(){
    randd = Math.floor(Math.random() * maxi) + mini; //rolling 6 sided dice, once...
    myLabel.textContent = randd;
}
*/
//ex3
const myButton = document.getElementById("myButton");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");
const maxi = 6;
const mini = 1;
let rand1;
let rand2;
let rand3;

myButton.onclick = function(){
    rand1 = Math.floor(Math.random()*maxi)+mini;
    rand2 = Math.floor(Math.random()*maxi)+mini;
    rand3 = Math.floor(Math.random()*maxi)+mini;
    label1.textContent = rand1;
    label2.textContent = rand2;
    label3.textContent = rand3;
}

