//classList = Element property in JavaScript used to interact
//            with an element's list of classes(css classes)
//            Allows you to make reusable classes for many elements
//            across your webpage

//add()
//remove()
//toggle(remove if present, add if not)
//replace(oldclass, newclass)
//contains()

const myH1 = document.getElementById('myH1');
const myBtn = document.getElementById('myBtn');

//TO ADD NEW CLASS 
myH1.classList.add('enabled');
myBtn.classList.add("enabled");
//myBtn.classList.remove("enabled");

//myBtn.classList.add("hover");

myBtn.addEventListener("mouseover", event => {
    event.target.classList.add("hover")
});

myBtn.addEventListener("mouseout", event => {
    event.target.classList.remove("hover")
});

//SAME WITH TOGGLE
/*
myBtn.addEventListener("mouseover", event => {
    event.target.classList.toggle("hover")
});

myBtn.addEventListener("mouseout", event => {
    event.target.classList.toggle("hover")
});
*/

myBtn.addEventListener('click', event => {

    if(event.target.classList.contains('disabled')){
    event.target.classList.replace('disabled', 'enabled')
    }
    else{
    event.target.classList.replace('enabled', 'disabled')

    }

});

myH1.addEventListener('click', event => {

    if(event.target.classList.contains('disabled')){
    event.target.classList.replace('disabled', 'enabled')
    }
    else{
    event.target.classList.replace('enabled', 'disabled')

    }

});

let btns = document.querySelectorAll('.myBtns');

btns.forEach(button => {
    button.classList.add('enabled');
});

/*
btns.forEach(button => {
    button.classList.remove('enabled');
});
*/

btns.forEach(button => {
    button.addEventListener('mouseover', event => {
        event.target.classList.toggle('hover');
    })
});

btns.forEach(button => {
    button.addEventListener('mouseout', event => {
        event.target.classList.toggle('hover');
    })
});


btns.forEach(button => {
button.addEventListener('click', event => {

    if(event.target.classList.contains('disabled')){
    event.target.classList.replace('disabled', 'enabled');
    //event.target.textContent += "👾"; not worth it
    }
    else{
    event.target.classList.replace('enabled', 'disabled')

    }

})

});