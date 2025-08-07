//array = a variable that can store multiple values
//array literal syntax 

let fruit = ["apple", "banana" , "orange"];

//fruit[0] = "kiwi"; //change the first element
fruit.push("mango"); //add a new element to the end of the array
fruit.pop(); //remove the last element of the array
fruit.unshift("strawberry"); //add a new element to the beginning of the array
fruit.shift(); //remove the first element of the array

console.log(fruit[0]);//apple //kiwi
console.log(fruit[1]);//banana
console.log(fruit[2]);//orange
console.log(fruit[3]); //undefined, because there is no 4th element//ater push: mango//after pop: undefined

let numOfFruits = fruit.length; //get the number of elements in the array
let index = fruit.indexOf('apple'); //get the index of the first occurrence of "apple"


console.log(numOfFruits); //3
console.log(index); //0 //-1 if not found or not in the array


//ex2

let vegetables = ["carrot", "potato", "cabbage", "onion", "tomato"];

for(let i = 0; i < vegetables.length; i++) {
    console.log(vegetables[i]);
}

for(let i = vegetables.length - 1; i >= 0 ; i--) {
    console.log(vegetables[i]);
}

for(let vegetable of vegetables) { //ehanced for loop
    console.log(vegetable);
}

vegetables.sort(); //sort the array in alphabetical order
for(let vegetable of vegetables) { 
    console.log(vegetable);// cabbage, carrot, onion, potato, tomato
}

vegetables.sort().reverse(); //sort the array in alphabetical order
for(let vegetable of vegetables) { 
    console.log(vegetable);// tomato, potato, onion, carrot, cabbage
}