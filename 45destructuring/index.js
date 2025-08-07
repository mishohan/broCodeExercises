//destructuring = extrat values from arrays and objects,
//                then assign them to variables in a convenient way
//                [] = to perform array destructuring
//                {} = to perform object destructruing
//                5 examples

//ex1
//SWAP THE VALUE OF TWO VARIABLES   
let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a);//2
console.log(b);//1

//ex2
// SWAP 2 ELEMENTS IN AN ARRAY 

const colors = ['red', 'green', 'blue', 'black', 'white'];

[colors[0], colors[4]] = [colors[4], colors[0]];

console.log(colors);

//ex3
//  ASSIGN ARRAY ELEMENTS TO VARIABLES

const color = ['red', 'green', 'blue', 'black', 'white'];

const[firstColor, secondColor, thirdColor, ...extraColors] = color;

console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);

//ex4
//EXTRACT VALUES FROM OBJECTS

const person1 = {
    firstName: "Spongbob",
    lastName: "SquarePants",
    age: 30,
    job: "Fry Cook",
}

const person2 = {
    firstName: "Patrick",
    lastName: "Star",
    age: 34,
}

const {firstName, lastName, age, job = "Unemployed"} = person2;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);


//ex5
//DESTRUCTURE IN FUNCTION PARAMETERS

function displayPerson({firstName1, lastName1, age1, job1}){
    console.log(`name: ${firstName1} ${lastName1}`);
    console.log(`age: ${age1}`);
    console.log(`job: ${job1}`);
}

const person3 = {
    firstName1: "Spongbob",
    lastName1: "SquarePants",
    age1: 30,
    job1: "Fry Cook",
}

const person4 = {
    firstName1: "Patrick",
    lastName1: "Star",
    age1: 34,
}

displayPerson(person3);