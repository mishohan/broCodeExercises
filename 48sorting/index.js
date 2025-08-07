//sort() = method used to sort elements of an array in place.
//         sorts elements as strings in lexicographic order, not alphabetical
//         lexicographic = (alphabet + numbers + symbols) as strings


let fruits = ['apple', 'orange', 'banana', 'coconut', 'pinapple'];
fruits.sort();

console.log(fruits);

let numbers = [1, 3, 2, 4, 6, 7, 5, 9, 10];
//numbers.sort((a, b) => a - b );
numbers.sort((a, b) => b - a );

console.log(numbers);

const people = [{name: 'spongbob', age: 30, gpa: 3.0},
                {name: 'patrick', age: 37, gpa: 2.5},
                {name: 'squidward', age: 51, gpa: 2.5},
                {name: 'sandy', age: 27, gpa: 4.0}]

//people.sort((a,b) => a.age - b.age);
//people.sort((a,b) => a.gpa - b.gpa);

people.sort((a, b) => a.name.localeCompare(b.name));

console.log(people);