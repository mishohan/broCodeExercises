//const = a variable that can't be changed

/*
//let pi = 3.14159; //when we're not defining pi as a constant we can change the value of the constant. so for precaution we use const
const PI = 3.1416; 
let radius;
let circumference;
//PI10 = 420.69; shows error as we tried to change the value of our constant

radius = window.prompt(`Enter the radius of a circle`);
radius = Number(radius); //when we ask for a value to be an input. the value inputs as string. So, we need to change the type to do mathmetical operations

circumference = 2 * PI * radius;

console.log(circumference);
*/

const PI = 3.1416; 
let radius;
let circumference;


document.getElementById("mySubmit").onclick = function(){
    radius = document.getElementById("myText").value;
    radius = Number(radius);
    circumference = 2 * PI * radius;
    //console.log(circumference);
    document.getElementById("myH3").textContent = circumference + "cm";
}