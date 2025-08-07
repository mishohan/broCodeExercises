//callback = a function that is passed as an argumnent
//           to another function

//            used to handle asynchronous operations;
//            1. Reading a file
//            2. Network requests
//            3. Interacting with databases

//             "Hey, when you're done, call this next."


//ex1
hello(wait); // passing the wait function as a callback
//hello(leave); // passing the leave function as a callback
//hello(goodbye); // passing the goodbye function as a callback

function hello(callback){
    console.log("Hello!");
    callback(); // calling the callback function
}

function leave(){
    console.log("Leave");
}

function wait(){
    console.log("Wait");
}

function goodbye(){
    console.log("Goodbye!");
}


//ex2

sum(displayConsole, 1, 2); // passing displayConsole as a callback
sum(displayPage, 1, 2); // passing displayPage as a callback

function sum(callback, x, y){
    let result = x + y;
    callback(result);
}

function displayConsole(result){
    console.log(result);
}

function displayPage(result){
    document.getElementById("myH1").textContent = result;
}