//Element selectors = Methods used to target and manipulate HTML elements
//                    They allow you to select one or multiple HTML elements
//                    from the DOM(Document Object Model)

//1. document.getElementById()          // ELEMENT OR NULL
//2. document.getElementsClassName()    // HTML COLLECTION
//3. document.getElementsByTagName()    // HTML COLLECTION
//4. document.querySelector()           // ELEMENT OR NULL
//5. document.querySelectorAll()        // NODELIST

// 1
const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = 'yellow';
myHeading.style.textAlign = 'center';

console.log(myHeading);

//2.
const fruits = document.getElementsByClassName("fruits");

for(let fruit of fruits){

    fruit.style.backgroundColor = "pink";
}
//fruits[0].style.backgroundColor = "pink";
//console.log(fruits);


Array.from(fruits).forEach(fruit => {
    fruit.style.textAlign = "center";
});


//3
const h4Elements = document.getElementsByTagName("h4");
//console.log(h4Elements);
const liElements = document.getElementsByTagName("li");

//h4Elements[0].style.backgroundColor = 'yellow';

/*
for(let h4Element of h4Elements){
    h4Element.style.backgroundColor = 'green';
    h4Element.style.textAlign = "center";

}

for(let liElement of liElements){
    liElement.style.textAlign = "center";
    liElement.style.listStyle = "circle";
}
*/

Array.from(h4Elements).forEach(h4Element => h4Element.style.backgroundColor = "lightgreen");

Array.from(liElements).forEach(liElement => liElement.style.listStyle = "none");


// 4
//const element = document.querySelector(".fruits");
const element = document.querySelector("li");
//const element = document.querySelector("h1");

element.style.backgroundColor = "green";


// 5
const foods = document.querySelectorAll("li");

foods[4].style.backgroundColor = 'red';

console.log(foods);

//foods.forEach( food => {food.style.backgroundColor = "royalblue"});