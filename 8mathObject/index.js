//Math = build-in object that provides a collection of properties and methods

Math.PI
console.log(Math.PI);//3.14159.. the value of pie
console.log(Math.E); //2.718... the value of exponential

//some math functions

//round()
let x = 3.21;
let y = 2;
let a = 1;
let z;

//z = Math.round(x);
//console.log(z);//the round value of 3.21 is 3.

//floor
//z = Math.floor(x);//the floor value of 3.21 is 3.
//console.log(z);

//ceiling
//z = Math.ceil(x);
//console.log(z); //the ceiling value of 3.21 is 4

//truncade
//z = Math.trunc(x);
//console.log(z); //3

//power
//z = Math.pow(x, y);
//console.log(z);

//squareroot
//z = Math.sprt(x);
//console.log(z);

//natural logaritm
//z = Math.log(x); //log 3.21 = 1.166...
//console.log(z);

//trigonometric
//z = Math.sin(x);
//z = Math.tan(x);
//z = Math.cos(x);

//absolute value
//z = Math.abs(x);

//sign of a value
//z = Math.sign(x);
//console.log(z); //1 for positive, -1 for negative, 0 for 0

//max and min value
let max = Math.max(x, y, a);
console.log(max); //3.21

let min = Math.min(x, y, a);
console.log(min); //1