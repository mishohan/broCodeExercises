//arrow functions = a concise way to write function expressions
//                 good for simple functions that you use only once
//                  (parameters) => some code

function hello(){
    console.log("Hello");
}

hello();

const hello1 = function(){
    console.log("Hello");
}

hello1();


//arrow
const hello2 = () => console.log("Hello");
hello2();


const hello3 = (name) => console.log(`Hello, ${name}`);
hello3("Shohan");// Hello, Shohan


//for multiple outputs
const hello4 = (name) => {console.log(`Hello, ${name}`)
                            console.log(`You're Old!`)};
hello4("Shohan");// Hello, Shohan
                //  You're Old!

//with 2 parameters
const hello5 = (name1, age) => {
            console.log( `Hello, ${name1}`)
            console.log(`You're ${age} years old!`)
};
hello5("MI", 25); //Hello, MI
                  //You're 25 years old!



setTimeout(hello6, 3000);

function hello6(){
    console.log("Hello: It took 3seconds");
}

//instead
setTimeout(function (){
    console.log("Hello: It took 3seconds, again!");
}, 3500);

//evenbetter

setTimeout(() => console.log("Hello: It took 3seconds, again but it's simple!"), 4000);

const numbers = [1, 2, 3, 4, 5, 6];
const squares = numbers.map((element) => Math.pow(element, 2));
console.log(squares);//[1, 4, 9, 16, 25, 36]

const cube = numbers.map((element) => Math.pow(element, 3));
console.log(cube);//[1, 8, 27, 64, 125, 216]

const evenNum = numbers.filter((element) => element % 2 === 0);
console.log(evenNum);//[2, 4, 6]

const oddNum = numbers.filter((element) => element % 2 !== 0);
console.log(oddNum);//[1, 3, 5]

const total = numbers.reduce((accumulator, element) => accumulator + element);
console.log(total); //21