//closure = A function defined inside of another function,
//          the inner function has access to the variables
//          and scope of the outer function
//          Allow for private variables and state maintenance
//          used frequently in JS frameworks: React, Vue, Angular


//ex1
function outer(){

    let message = 'Hello';

    function inner(){
         console.log(message);
    }

    inner();
}

outer();


//ex2

function counter(){

     let count = 0;

    function increment(){
   
        count++;
        console.log(`Count increased to ${count}`);

    }
    function getCount(){
        return count;
    }
    return{increment, getCount};
}

const counts = counter();

counts.increment();
counts.increment();
counts.increment();

console.log(`The current count is ${counts.getCount()}`);


//ex3
function createGame(){
    
let score = 0;

function increaseScore(points){
        score += points;
        console.log(`+${points}pts`);
}


function decreaseScore(points){
        score -= points;
        console.log(`-${points}pts`);
}

function getScore(){
    return score;
}

return{increaseScore, decreaseScore, getScore};
    
}


const game = createGame();

game.increaseScore(5);
game.increaseScore(6);
game.decreaseScore(3);

console.log(`The final Score is ${game.getScore()} pts.`);

