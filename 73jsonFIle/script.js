//JSON = (JavaScript Object Notation) data-interchange format
//      Used for exchanging data between a server and a web application
//      JSON files {key:value} OR [value1, value2, value3] OR [{}, {}, {}]

//      JSON.stringify() = converts a JS object to a JSON string.
//      JSON.parse() = converts a JSON string to a JS object.
//      To fetch a JSON file we use fetch() function

//JSON.stringify()

const names = ["Spongbob", "patrick", "squidward", "sandy"];
const person = { "name": "Spongbob",    "age": 30,  "isEmployed": true,   "hobbies": ["jellyfishing", "karate", "cooking"]};
const people = [{   "name": "Spongbob", "age": 30,  "isEmployed": true},
               {    "name": "Patrick",  "age": 34,  "isEmployed": false},
               {    "name": "squidward", "age": 50, "isEmployed": true},
               {    "name": "sandy",    "age": 27,  "isEmployed": false}];

const jsonString1 = JSON.stringify(names);
const jsonString2 = JSON.stringify(person);
const jsonString3 = JSON.stringify(people);

// console.log(names);
// console.log(person);
// console.log(people);

console.log(jsonString1);
console.log(jsonString2);
console.log(jsonString3);



//      JSON.parse()

const jsonNames = `["Spongbob", "patrick", "squidward", "sandy"]`;
const jsonPerson = `{ "name": "Spongbob",    "age": 30,  "isEmployed": true,   "hobbies": ["jellyfishing", "karate", "cooking"]}`;
const jsonPeople = `[{   "name": "Spongbob", "age": 30,  "isEmployed": true},
                    {"name": "Patrick",  "age": 34,  "isEmployed": false},
                    {"name": "squidward", "age": 50, "isEmployed": true},
                    {"name": "sandy",    "age": 27,  "isEmployed": false}]`;

const persedData1 = JSON.parse(jsonNames);
const persedData2 = JSON.parse(jsonPerson);
const persedData3 = JSON.parse(jsonPeople);


// console.log(jsonNames);
// console.log(jsonPerson);
// console.log(jsonPeople);

console.log(persedData1);
console.log(persedData2);
console.log(persedData3);



//FETCH A JSON FILE

fetch("names.json")
    .then(response => response.json())
    .then(value => console.log(value))

fetch("person.json")
    .then(response => response.json())
    .then(value => console.log(value))

fetch("people.json")
    .then(response => response.json())
    .then(value => console.log(value))

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value =>  console.log(value)))

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value =>  console.log(value.name)))

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value =>  console.log(value.age)))

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value =>  console.log(value.isEmployed)))
    // .catch(error => console.error(error)); To catch an error