//Arithmetic Operators = operands(values, variables, etc.)
//                       operators(+ - * /)
//                       ex. 11 = x + 5;

let students = 31; //or augmented assignment operators
//students = students + 1; or students += 1;
//students = students - 1; or students -=1;
//students = students * 2; 
//students = students / 2;
//students = students ** 2; //exponent or students **=2;
//students = students % 2; //remainder or students %= 2;

//incriment and decrement operator

//students++;
students--;

console.log(students);



/*Operator precedence
    1. parenthesis ()
    2. exponents
    3. multiplication & division & modulo
    4. addition and subtraction
*/

let result = 1 + 2 * 3 + 4 ** 2;
//first exponents(as there are no parenthesis): 4 ** 2 = 16
// multiplicaiton: 2 * 3 = 6;
//expression becomes: 1 + 6 + 16; = 23;
console.log(result);

let result1 = 12 % 5 + 8 / 2; //12 % 5 + 4 = 2 + 4 = 6;
console.log(result1);

console.log (6 / 2 ** (2 + 5)); // 6 / 2 ** 7 = 6 / 128 = 0.046875;

