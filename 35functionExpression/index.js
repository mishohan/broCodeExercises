//function declaration = define a reusable block of code
//                       that performs a specific task
/*
function hello(){
    console.log("Hello!");
}
*/
//function expression = a way to define functions as 
//                      values or variables

/*
const hello = function(){
    console.log("Hello");
}

hello();
*/

setTimeout(function(){
    console.log("Hello");
}, 3000);


//ex2

const numbers = [1, 2, 3, 4, 5, 6];
console.log(numbers.map(square));

function square(element){
    return Math.pow(element, 2);
}
//or
console.log(numbers.map(function(element){
    return Math.pow(element, 2);
}));//[1, 4, 9, 16, 25, 36]

console.log(numbers.map(function(element){
    return Math.pow(element, 3);
}));//[1, 8, 27, 64, 125, 216]

console.log(numbers.filter(function(element){
    return element % 2 === 0;
}));// [2, 4, 6]

console.log(numbers.filter(function(element){
    return element % 2 !== 0;
}));//[1, 3, 5]

console.log(numbers.reduce(function(accumulator, element){
    return accumulator + element;
}));//21