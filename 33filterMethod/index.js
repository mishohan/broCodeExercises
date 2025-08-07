// .filter() = creates a new array by filtering out elements


//ex1
let numbers = [1, 2, 3, 4, 5, 6, 7];
let evenNums = numbers.filter(isEven);
let oddNums = numbers.filter(isOdd);

console.log(evenNums);
console.log(oddNums);

function isEven(element){
    return element % 2 === 0
}

function isOdd(element){
    return element % 2 !== 0
}

//ex2
const ages = [16, 17, 18, 19, 20, 60];
const adults = ages.filter(isAdult);
const child = ages.filter(isChild);

console.log(adults);
console.log(child);

function isAdult(element){
    return element >= 18;
}

function isChild(element){
    return element < 18;
}

//ex3 
const words = ["apple", "orange", "banana", "kiwi", "pomegranate", "coconut"];

const shortwords = words.filter(getShortWords);
const longwords = words.filter(getLongWords);

console.log(shortwords);
console.log(longwords);

function getShortWords(element){
    return element.length <= 6;
}

function getLongWords(element){
    return element.length > 6;
}