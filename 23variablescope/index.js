//variable scope = where a variable is recognized 
//                 and accessible (local vs global)

//global variables(scope)

let x = 3;

function function1(){
    console.log(x);
}
function function2(){
    console.log(x);
}
function1();//3
function2();//3 so in global variable we use the same value for multiple functions but not recommended


//local variables(scope)

function function3(){
    let x = 2;
    console.log(x);
}

function function4(){
    let y = 1;
    console.log(y);
}

function3();//2
function4();//1