//NodeList = Static collection of HTML elements by(id, class, element)
//           Can be creatd by using querySelectorAll()
//           Similar to an array, but no (map, filter, reduce), do have forEach method
//           NodeList won't update to automatically reflect changes

let buttons = document.querySelectorAll(".myBtn");


//ADD HTML/CSS PROPERTIES

buttons.forEach(button => {
    button.style.backgroundColor = "hsl(225, 73%, 50%)";
    button.textContent += "😍";
});


//CLICK event Listener
buttons.forEach(button => {
    button.addEventListener("click", event => {
        event.target.style.backgroundColor = "tomato"
    })
});


//MOUSEOVER + MOUSEOUT event listener
buttons.forEach(button => {
    button.addEventListener("mouseover", event =>{
        event.target.style.backgroundColor = "hsl(225, 73%, 35%)";
    })
});

buttons.forEach(button => {
    button.addEventListener("mouseout", event =>{
        event.target.style.backgroundColor = "hsl(225, 73%, 50%)";
    })
});


//ADD AN ELEMENT
 //STEP 1
const newBtn = document.createElement("button");
 //STEP 2
newBtn.textContent = "Button 5";
newBtn.classList = "myBtn";
//STEP 3
document.body.appendChild(newBtn);

//console.log(buttons);


//To Add button 5 into our Nodelist...
//we need to manually add it using querySelectorAll("")
buttons = document.querySelectorAll(".myBtn");
//console.log(buttons);


//REMOVE AN ELEMENT
buttons.forEach(button => {
    button.addEventListener("click", event => {
        event.target.remove();
        //console.log(buttons);
        buttons = document.querySelectorAll(".myBtn");
        //console.log(buttons);
    })
});