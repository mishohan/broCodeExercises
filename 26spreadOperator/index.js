//spread operator = ... allows an iterable such as an 
//  array or string to be expanded into separate elements(unpacks the elements)
//  where 0+ arguments are expected or an array

let numbers = [1, 2, 3, 4, 5];

console.log(numbers); // [1, 2, 3, 4, 5]
console.log(...numbers); // 1 2 3 4 5

let max = Math.max(...numbers);//maximum value in our array
let min = Math.min(...numbers);//minimum value in our array

console.log(max); // 5
console.log(min); // 1 

let userName = "MI Shohan";
let letters = [...userName]; //spread operator converts string to array
console.log(letters); // [ 'M', 'I', ' ', 'S', 'h', 'o', 'a', 'n' ]

let newletter = [...userName].join(""); //spread operator converts string to array and then joins it back to string
console.log(newletter); // MI Shohan
console.log([...userName].join("-")); // M-I- -S-h-o-a-n 

let fruits = ["apple", "banana", "orange"];
let newFruits = [...fruits]; //shallow copy of the array


let vegetables = ["carrot", "broccoli", "spinach"];

let foods = [...fruits, ...vegetables, "eggs", "milk"]; //combines two arrays


console.log(fruits); // [ 'apple', 'banana', 'orange' ]
console.log(newFruits); // [ 'apple', 'banana', 'orange' ]
console.log(foods); // [ 'apple', 'banana', 'orange', 'carrot', 'broccoli', 'spinach' ] 