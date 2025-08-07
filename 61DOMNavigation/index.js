//DOM Navigation = The process of navigating through the stucture
//                 of an HTML document using JavaScript

//.firstElementChild
//.lastElementChild
//.nextElementSibling
//.previousElementSibling
//.parentElement
//.children

// .firstElementChild
const element = document.getElementById("fruits"); //or vegetables or desserts
const firstChild = element.firstElementChild;
firstChild.style.backgroundColor = "yellow";

//const lastChild = element.lastElementChild;
//lastChild.style.backgroundColor = "yellow";

const ulElements = document.querySelectorAll("ul");

/*ulElemnts.forEach(ulElemnt => {
    const firstChild = ulElemnt.firstElementChild;
    firstChild.style.backgroundColor = "green";*/

//.lastElementChild
ulElements.forEach(ulElement => {
    const lastchild = ulElement.lastElementChild;
    lastchild.style.backgroundColor = "pink";
});

//.nextElementSibling
const sibling = document.getElementById("apple"); //or any id you wanna select
const nextSibling = sibling.nextElementSibling;
nextSibling.style.backgroundColor = "skyblue";


//.previousElementSibling
const onions = document.getElementById("onions");
const previousSibling = onions.previousElementSibling;
previousSibling.style.backgroundColor = "lightgreen";


//.parentElement
const child = document.getElementById("pie");
const parent = child.parentElement;
parent.style.backgroundColor = "wheat";


//.children
const parent3 = document.getElementById("desserts");
const children = parent3.children;

Array.from(children).forEach(child => {
    child.style.backgroundColor = "skyblue"
});