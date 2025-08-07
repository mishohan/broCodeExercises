//Async/Await = Async = makes a function return a promise
//              Await = makes an async function wait for a promise

//              Allows you to write asynchronous code in a synchronous manner
//              Async doesn't have resole or reject parameteres
//              Everything after Await is placed in an event queue



function walkDog(){

    return new Promise((resolve, reject) =>{
        setTimeout(() => {

            const dogwalked = true; //try false

            if(dogwalked){
                resolve("You Walk the dog 🐕");
            }
            else{
                reject("You DIDN'T walked the dog.");
            }
        }, 1500);

    });
}

function cleanKitchen(){
    
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const kitchencleaned = true;

            if(kitchencleaned){
                resolve("You clean the kitchen 🧹");        
            }
            else{
                reject("You DIDN'T clean the Kitchen");
            }
        }, 2500);
    });
}

function takeOutTrash(){
    
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const takeouttrash = true;

                if(takeouttrash){

                    resolve("You take out the trash 🗑️");
                }
                else{
                    reject("You DIDN'T takeout tarsh");
                }
        }, 500);
    });
}

//method chaining promises
/*
walkDog().then(value => {console.log(value); return cleanKitchen()})
        .then(value => {console.log(value); return takeOutTrash()})
        .then(value => {console.log(value); console.log("You finished all the chores!")})
        //if any promise reject we add catch method to catch any reject
        .catch(error => console.error(error));
        */
//the f*ck is this?

//using async and await

async function  doChores(params) {

    try{
        const walkDogResult = await walkDog();
    console.log(walkDogResult);

    const cleanKitchenResult = await cleanKitchen();
    console.log(cleanKitchenResult);

    const takeOutTrashResult = await takeOutTrash();
    console.log(takeOutTrashResult);

    console.log("You finished all the chores!");
    }
    catch(error){
        console.error(error);
    }
}

doChores();