//function = A section of reusable code.
//           Declare code once, use it whenever you want;
//           Call the function to execute that code.

//let userName = "Shohan";
//let age = 26;

//here we created a function names haapyBirthday() and inside the {} braces, we tell the functions work.
function happyBirthday(userName, age) {//here userName and age are parameters, and they're same as decelearing new veriables on line 5 & 6;
    console.log(`Happy Birthday to You!`);
    console.log(`Happy Birthday to You!`);
    console.log(`Happy Birthday dear ${userName}!`);
    console.log(`Happy Birthday to You!`);
    console.log(`You're ${age} years old now`);
}

//by calling the function, we're executing all the code inside happyBirthday function.
happyBirthday("Shohan", 26);//here "Shohan" & 26 are arguments, we're letting the function know that the value of userName is "Shohan" and age is 26;
happyBirthday("Spongebob", 30);
happyBirthday(37 , "Patrick"); //remember! the order of parameter and it's corrosponding arguments does matter



//adding two number
//return keyword
function add(x, y){
    let result = x + y;
    return result; //when we envoke the function anywhere in our code return make sure to provide the value of result; without return we're gonna get: "Undefined" as our result

    //instead of declearing a variable result as x + y; we can just write
    //retun x + y; //which does the samething
}
console.log(add(2, 3));//5


//substract funtion
function sub(x, y){
    return x - y;
}
console.log(sub(2, 5)); //-3

//multiply function
function mul(x, y){
    return x*y;
}
console.log(mul(2, 3));//6

//divide
function div(x, y){
    return x/y;
}
console.log(div(4, 2)); //2


//even
function isEven(number){
    if(number % 2 === 0){
        return true;
    }
    else{
        return false;
    }

    //or
    // return number % 2 === 0? ture : false;
}
console.log(isEven(3)); //false

function isValidEmail(email){

    /*if(email.includes("@")){
        return true;
    }
    else{
        return false;
    }*/

    //or
    return email.includes("@")? true: false;
}
console.log(isValidEmail("Shohan@email.com"));//true
console.log(isValidEmail("Shohanemail.com"));//false