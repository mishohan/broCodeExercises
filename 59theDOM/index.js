//DOM = Document Object Model
//      Object{} that represent the page you see in the web browser
//      and provides you with an API to interact with it.
//      Web browser constructs the DOM when it loads an HTML document,
//      and structures all the elements in a tree-like representation.
//      JavaScript can access the DOM to dynamically
//      change the content, structure, and style of a web page.

//document.getElementById("");

//document.title = "My Website";

//console.log(document);
//console.dir(document);

//to change background
//document.body.style.backgroundColor = "hsl(0, 0% , 15%)";

const userName = " Shohan";
const welcomMsg = document.getElementById("welcome-msg");

welcomMsg.textContent += userName === "" ? `Guest` : userName;