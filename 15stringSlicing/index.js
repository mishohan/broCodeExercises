//string slicing = creating a substring form a portion of another string

//string.slice(start, end)

const fullName = "MI Shohan";

let firstName = fullName.slice(3, 9);
let lastName = fullName.slice(0, 2);

let firstChar = fullName.slice(0,1);
let lastChar = fullName.slice(-1);

console.log(firstName);//Shohan
console.log(lastName);//MI
console.log(firstChar);//M
console.log(lastChar);//n



//a better way to display first and last name is by finding the whitespace inside of the string

let firstname = fullName.slice(0, fullName.indexOf(" "));
let lastname = fullName.slice(fullName.indexOf(" ") +1);

console.log(firstname);//MI
console.log(lastname);//Shohan


//exercise

const email = "BroCode@gmail.com";

let userName = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@") +1);

console.log(userName);//BroCode
console.log(extension);//gamil.com