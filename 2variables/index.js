//variable = A container that stores a value.
//           Behaves as if it were the value it contains.

//1. declaration 
let x;

//2. assignment 
x = 100;
console.log(x);

//datatypes

//1. number

let age = 25;
let price = 10.99;
let gpa = 2.1;

console.log(age);
console.log(price);
console.log(gpa);

console.log(`You are ${age} years old.`);
console.log(`The price is ${price}`);
console.log(`Your gpa is: ${gpa}`);

//datatype of variable
console.log(typeof gpa);



//2.strings

let firstName = "Shohan";
let favouriteFood = "Pizza";
let email = "shohan123@gmail.com";

console.log(typeof firstName);
console.log(`Your name is ${firstName}`);
console.log(`You like ${favouriteFood}`);
console.log(`Your email is ${email}`);

//3.booleans

let online = true; //true or false
let forSale = false;
let isStudent = true;

console.log(typeof online);
console.log(`Shohan is online: ${online}`);
console.log(`Is this Car for sale: ${forSale}`);
console.log(`Enrolled: ${isStudent}`);

//we are going to display some variables in our webpage

let fullName = "Md Shohan";
let Age = 26;
let student = false;

document.getElementById("p1").textContent = `Your Name is ${fullName}`;
document.getElementById("p2").textContent = `You are ${Age} years old`;
document.getElementById("p3").textContent = `You read in School: ${student}`;