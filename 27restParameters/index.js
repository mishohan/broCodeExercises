//rest parameters = (...rest) allow a function work with a variable
// number of arguments by building them into an array

//                 spread = expands an array into separate elements
//                 rest = bundles seperate elements into an array
// to put it simply, they do the opposite of each other

//ex1
function openFridge(...foods){  // rest parameters // here ... is used to get any number of arguments passed to the function
    console.log('You have the following foods in your fridge:');
    console.log(foods); // (5) ['pizza', 'burger', 'pasta', 'salad', 'soda']
    console.log(...foods);//spread operator // here ... is used to spread the array into individual elements
}

const food1 = 'pizza';
const food2 = 'burger';
const food3 = 'pasta'; 
const food4 = 'salad';
const food5 = 'soda';

openFridge(food1, food2, food3, food4, food5);

//ex2
function getFood(...foods){
    return foods;
}

const foods = getFood(food1, food2, food3, food4, food5);
console.log(foods); // (5) ['pizza', 'burger', 'pasta, 'salad', 'soda']


//ex3
function sum(...numbers){

    let result = 0;
    for(let number of numbers){
        result += number;
    }
    return result; //make sure to return the result
}

const total = sum(1, 2, 3, 4, 5);
console.log(`Your total is $${total}.`); // 15



//ex4
function sum(...numbers){

    let result = 0;
    for(let number of numbers){
        result += number;
    }
    return result / numbers.length;
}

const average = sum(75, 100, 85, 90, 95);
console.log(`Your average is ${average}.`); // 89

//ex5
function combineStrings(...strings){
    return strings.join(" "); // join the strings with a space
}

const fullName = combineStrings('John', 'Doe', 'Smith');
console.log(`Your full name is ${fullName}.`); // Your full name is John Doe Smith