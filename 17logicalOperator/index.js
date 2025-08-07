//logical operators = used to combine or manipulate boolean values (true and false)

//  AND: &&
//  OR: ||
//  NOT: !

const temp = 20;

/*
if(temp > 0){
    console.log("The weather is good");
}
else if(temp <= 30){
    console.log("The weather is GOOD");
}
else{
    console.log("The weather is BAD");
}
    */


//with logical operator we write less code
//AND
if(temp > 0 && temp <= 30){
    console.log("The weather is Good");
}
else{
    console.log("The weather is Bad");
}

//OR
if(temp < 0 || temp >30){
    console.log("The weather is Bad");
}
else{
    console.log("The weather is Good");
}

//NOT
//const isSunny = true;
const isSunny = false;

if(isSunny){
    console.log("It's Sunny");
}
else{
    console.log("It's Cloudy")
}