//Error = An Object that is created to represent a problem that occurs
//        Occur often with user input or establishing a connection


//console.lag("Hello"); Uncaught TypeError: console.lag is not a function
//console.log(x); Uncaught ReferenceError: x is not defined
//Error can occur for multiple issues
//NETWORK ERRORS
//PROMISE REJECTION
//SEQURITY ERRORS

//To Prevent issues from occuring
//try { } = Encloses code that might potentially cause an error
//catch { } = Catch and handle any thrown Errors from try{ }
//finally{ } = (optional) Always executes. Used mostly for clean up
//              ex. close files, close connections, release resources


//ex1
try{
    console.log(x);
}
catch(error){
    console.error(error); //ReferenceError: x is not defined
}
finally{
    //used to
    //CLOSE FILES
    //CLOSE CONNECTIONS
    //RELEASE RESOURCES
    console.log('This always executes');
}

console.log("You have reached the end!");


//ex2
//errors can occur while accepting user input


try{
    const dividend = Number(window.prompt("Enter a dividend: "));
    const divisor = Number(window.prompt("Enter a divisor: "));

    if(divisor == 0){
        throw new Error("You can't divide by zero");
    }
    if(isNaN(dividend) || isNaN(divisor)){
        throw new Error("values must be a number");
    }

    const result = dividend/divisor;
    console.log(result); //TypeError: console.lag is not a function
}
catch(error){
    console.error(error); 
}

console.log("You Have reached the end")