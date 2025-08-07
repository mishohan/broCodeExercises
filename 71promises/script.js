//promise = An object that manages asynchronous operations.
//          Wrap a promise Object around {asynchrounous code}
//          "I promise to return a value"
//          PENDING -> RESOLVE or REJECTED
//          new promise((resolve, reject) => {asynchronous code})

// DO THESE CHORES IN ORDER

// 1. WALK THE DOG
// 2. CLEAN THE KITCHEN
// 3. TAKE OUT THE TRASH

function walkDog(){ //use callback as parameter for using callback hell
    /*setTimeout(() => {
        console.log("You Walk the dog 🐕");
        callback();
    }, 1500);*/

    //to use promise, we'll return an object

    return new Promise((resolve, reject) =>{
        setTimeout(() => {

            const dogwalked = true; //try using false to see what happens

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
            const tookouttrash = true;
                if(tookouttrash){
                    resolve("You took out the trash 🗑️");
                }
                else{
                    reject("You DIDN'T takeout tarsh");
                }
    }, 500);
    });
}


//callback hell
/*
walkDog(()=>{
    cleanKitchen(() =>{
        takeOutTrash(()=>{
            console.log("You finished all the chores!");
        })
    })
})
*/

//method chaining our promises

walkDog().then(value => {console.log(value); return cleanKitchen()})
        .then(value => {console.log(value); return takeOutTrash()})
        .then(value => {console.log(value); console.log("You finished all the chores!")})
        //if any promise reject we add catch method to catch any reject
        .catch(error => console.error(error));