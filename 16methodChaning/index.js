//Method Chaining = calling one method after another
//                  in one continuous line of code.


let userName = window.prompt(`Enter Your Username:`);

//------NO METHOD CHAINING-------

//while we enter some text in the popup window, we can enter whitespaces before and after. Now I want to eliminate those whitespaces, make some styling to our string

/*
userName = userName.trim(); //eliminates whitespaces from the string
let letter = userName.charAt(0); //picksup the first letter of the string
letter = letter.toUpperCase();//makes the first letter into an upperCase letter

let extraChars = userName.slice(1);//slice the sting from the second character to the end.
extraChars = extraChars.toLowerCase();// convers the characters into lower case
userName = letter + extraChars; //combines the first character and the remaining characterssh

console.log(userName);
*/


//-------METHOD CHAINING--------

userName = userName.trim().charAt(0).toUpperCase() + userName.trim().slice(1).toLowerCase();
console.log(userName);
