const fruits = [{name: 'apple', color: 'red', calories: 95},
                {name: 'orange', color: 'orange', calories: 45},
                {name: 'banana', color: 'yellow', calories: 105},
                {name: 'coconut', color: 'white', calories: 159},
                {name: 'pineapple', color: 'yellow', calories: 37}];

console.log(fruits[0].name);
console.log(fruits[1].name);
console.log(fruits[2].name);
console.log(fruits[3].name);
console.log(fruits[4].name);

console.log(fruits[0].color);
console.log(fruits[1].color);
console.log(fruits[2].color);
console.log(fruits[3].color);
console.log(fruits[4].color);

console.log(fruits[0].calories);
console.log(fruits[1].calories);
console.log(fruits[2].calories);
console.log(fruits[3].calories);
console.log(fruits[4].calories);

//fruits.push({name: 'grape', color: 'purple', calories: '64'});
//console.log(fruits);

//fruits.pop();
//fruits.splice(1, 2)

//fruits.forEach(fruits => console.log(fruits))
fruits.forEach(fruits => console.log(fruits.name))

const fruitNames = fruits.map(fruits => fruits.name);
const fruitColors= fruits.map(fruits => fruits.color);
const fruitCalories= fruits.map(fruits => fruits.calories);

console.log(fruitNames);
console.log(fruitColors);
console.log(fruitCalories);

const yellowFruits = fruits.filter(fruits => fruits.color === "yellow");
const lowCalFruits = fruits.filter(fruits => fruits.calories < 100);
const highCalFruits = fruits.filter(fruits => fruits.calories > 100);


console.log(yellowFruits);
console.log(lowCalFruits);
console.log(highCalFruits);


const maxfruit = fruits.reduce((max, fruit) => fruits.calories > max.calories ? fruits : max);
const minfruit = fruits.reduce((min, fruit) => fruits.calories < min.calories ? fruits : min);

console.log(maxfruit);
console.log(minfruit);
