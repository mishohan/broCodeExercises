//while loop = repeat some code WHILE some conditon is ture

let userName = "";

/*
if(userName === ""){
    console.log(`You didn't enter your name`);
}
else{
    console.log(`Hello ${userName}`);
}*/

//same as: in while loop

while(userName === "" || userName === null){
    //console.log(`You didn't enter your name`);
    userName = window.prompt(`Enter Your name`);

}
console.log(`Hello ${userName}`);

//or
/*
let user;

do{
    user = window.prompt(`Enter Your Name:`);
    }while(user === "" || user === null);

    console.log(`Hello ${user}`);

    */
//do while loop does the condition first and the execute the while

let loggedIn = false;
let username;
let password;

while(!loggedIn){
    username = window.prompt(`Enter your username`);
    password = window.prompt(`Enter your password`);

    if(username === "myUsername" && password === "myPassword"){
        loggedIn = true;
        console.log(`You're logged In`);
    }
    else{
        console.log("Invalid Credentials! Please try again")
    }
}