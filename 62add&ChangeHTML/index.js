//EX1 <h1>

//STEP 1 CREATE THE ELEMENT
const newH1 = document.createElement("h1");

//STEP 2 ADD ATTRIBUTES/PROPERTIES
newH1.textContent = "I like Pizza!"
newH1.id = "myH1";
newH1.style.color = 'tomato';
newH1.style.textAlign = 'center';

//STEP 3 APPEND ELEMENT TO DOM
//document.body.append(newH1);
//document.body.prepend(newH1);
document.getElementById("box1").append(newH1);
//document.getElementById("box1").prepend(newH1);

//const box2 = document.getElementById('box2');
//document.body.insertBefore(newH1, box2);

//what if there is no id in the divs only one same class
//const boxes = document.querySelectorAll('.box');
//document.body.insertBefore(newH1, boxes[1]);

//STEP 4 REMOVE HTML ELEMENT
//document.body.removeChild(newH1);

//when the element you want to remove is not a child element of body
document.getElementById("box1").removeChild(newH1);




//EX2 <ul>
//STEP 1 CREATE THE ELEMENT
const newListItem = document.createElement("li");


//STEP 2 ADD ATTRIBUTES/PROPERTIES
newListItem.textContent = "Coconout";
newListItem.id = "coconout";
newListItem.style.fontWeight = "bold";
newListItem.style.backgroundColor = "lightgreen";

//STEP 3 APPEND ELEMENT TO DOM
//document.body.append(newListItem);
//document.body.prepend(newListItem);
//document.getElementById("fruits").append(newListItem);
//document.getElementById("fruits").prepend(newListItem);
//const orange = document.getElementById('orange');
//document.getElementById('fruits').insertBefore(newListItem, orange);
//what if there is no id in the li
const listItems = document.querySelectorAll('#fruits li');
document.getElementById("fruits").insertBefore(newListItem, listItems[2]);


//STEP 4 REMOVE HTML ELEMENT
//document.getElementById("fruits").removeChild(newListItem);