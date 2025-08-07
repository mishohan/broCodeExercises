//forEach() = method used to iterate over the elements
//            of an array and apply a specified function (callback)
//            to each element in the array.

//            array.forEach(callback)
//            element, index, array are provided


//ex1
let numbers = [1, 2, 3, 4 , 5];

numbers.forEach(cube); // This will cube the elements in the array
//numbers.forEach(square); // This will square the elements in the array
//numbers.forEach(triple); // This will triple the elements in the array
//numbers.forEach(double); // This will double the elements in the array
numbers.forEach(display); 


function display(element){
    console.log(element);
}

function triple(element, index, array){
    array[index] = element * 3;

}

function square(element, index, array){
    array[index] = Math.pow(element, 2);

}

function cube(element, index, array){
    array[index] = Math.pow(element, 3);

}

function double(element, index, array){
    array[index] = element * 2;

}


//ex2

let fruits = ["apple", "banana", "orange", "grape", "kiwi"];


fruits.forEach(capitalize);
//fruits.forEach(lowerCase); // This will convert the elements to lowercase
//fruits.forEach(upperCase); // This will convert the elements to uppercase
fruits.forEach(displayFruit);

function upperCase(element, index, array){
    array[index] = element.toUpperCase();
}

function lowerCase(element, index, array){
    array[index] = element.toLowerCase();  
}

function capitalize(element, index, array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

function displayFruit(element){
    console.log(element);
    
}
