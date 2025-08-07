//eventListener = Listen for specific events to create interactive web pages
//                events: click, mouseover, mouseout
//                .addEventListener(event, callback)


const myBox = document.getElementById("myBox");
const myButton = document.getElementById("myButton");

/*
function changeColor(event){
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "Ouch! 😢";
}
myBox.addEventListener("click", chageColor);
*/

/*
myBox.addEventListener("click", function(event){
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "Ouch! 😢";
});
*/

myBox.addEventListener("click", (event) => {
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "OUCH!😢";
    event.target.style.textalign = "center";
});

myButton.addEventListener("click", (event) => {
    myBox.style.backgroundColor = "tomato";
    myBox.textContent = "OUCH!😢";
    myBox.style.textalign = "center";
});

myBox.addEventListener("mouseover", event => {
    event.target.style.backgroundColor = "lightgreen";
    event.target.textContent = "Don't do it 🫤";
}
);

myButton.addEventListener("mouseover", event => {
    myBox.style.backgroundColor = "lightgreen";
    myBox.textContent = "Don't do it 🫤";
}
);


myBox.addEventListener("mouseout", event => {
    event.target.style.backgroundColor = "royalblue";
    event.target.textContent = "Click Me! 😚";
}
);

myButton.addEventListener("mouseout", event => {
    myBox.style.backgroundColor = "royalblue";
    myBox.textContent = "Click Me! 😚";
}
);