//string methods = allow you to manipulate and work with text (strings.)

let userName = "BroCode  ";

console.log(userName.charAt(0));//B : character at position 0
console.log(userName.charAt(1));
console.log(userName.charAt(2));

console.log(userName.indexOf("o"));// 2: what is the character position of o
console.log(userName.indexOf("B"));// 0: what is the character position of B e.g, the first letter

console.log(userName.lastIndexOf("o")); //4: what is the position of last o; e.g BroCode. here the position of last o is 4;
console.log(userName.length);// length of our string

console.log(userName.trim());//trim eliminates the whitespaces in the string

console.log(userName.toUpperCase());

console.log(userName.toLowerCase());

console.log(userName.repeat(3));

console.log(userName.startsWith(" "));//does the string starts with a whitespace?: false
console.log(userName.startsWith("B"));//does the string starts with B? ture.

if(userName.startsWith("B")){
    console.log(`You're Name Starts with B, huh?`);
}
else{
    console.log(`Your Name does not starts with a B`);
}

console.log(userName.endsWith(" "))//true

console.log(userName.includes(" "));//true; does your userName includes whitespace? : yes(true)
console.log(userName.includes("B"));//ture
console.log(userName.includes("x"));//false



let phoneNumber = "123-456-789";
phoneNumber = phoneNumber.replaceAll("-", " ");//repleaces all dashes(-) with whitespace
console.log(phoneNumber);

//console.log(phoneNumber = phoneNumber.padStart(15, "0"));//0000123 456 789; //makes the string into a 15 character string and additonal characters are replaces by 0 from start
console.log(phoneNumber = phoneNumber.padEnd(15, "0"));//123 456 7890000