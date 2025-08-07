//How to accept user Input

//1. Easy way = window prompt
//2. PROFESSIONAL WAY = HTML textbox

//1.
//let userName;
//userName = window.prompt("What's your username?");
//console.log(userName);

//2.
let username;
document.getElementById("mySubmit").onclick = function(){
    username = document.getElementById("myText").value;
    document.getElementById("myH1").textContent = `Hello, ${username}`;
    console.log(username);
}