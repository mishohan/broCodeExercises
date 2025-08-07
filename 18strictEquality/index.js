// = assignment operator
// == comparison operator(compare if values are equal)
// === strict equality operator(compare if values & datatype are equal)
// != inequality operator
// !== strict inequality operator

//Strict Equality Operator
const PI = 3.14; //PI is a Number datatype

//comparison operator
if(PI == "3.14"){
    console.log("This is Pi");
}
else{
    console.log("That is NOT pi");
}

//answer: This is Pi; that's because ==(comparison operator) compares just the values

if(PI === "3.14"){ //here comparing with a string
    console.log("This is Pi");
}
else{
    console.log("That is NOT pi");
}

//answer: This is NOT pi; that's because ===(strict equality) operator compares both value and datatype

 //Not Equal


if(PI != "3.14"){ //here comparing with a string
    console.log("This is NOT Pi");
}
else{
    console.log("That is pi");
}

if(PI !== "3.14"){ //here comparing with a string
    console.log("This is NOT Pi");
}
else{
    console.log("That is pi"); 
}