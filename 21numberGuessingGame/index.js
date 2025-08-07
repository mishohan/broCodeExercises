//Number Guessing Game

const minNUm = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNUm + 1));

let attempts = 0;
let guess;
let running = true;

while(running){
    guess = window.prompt(`Guess a Number between ${minNUm} to ${maxNum}: `);
    guess = Number(guess);

    if(isNaN(guess)){
        window.alert("Please enter a valid number");
    }
    else if(guess < minNUm || guess > maxNum){
        window.alert(`Please guess a Number between ${minNUm} to ${maxNum}: `);
    }
    else{
        attempts++;
        if(guess<answer){
            window.alert(`Too low! Try Again!`);
        }
        else if(guess>answer){
            window.alert(`Too High! Try agian!`);
        }
        else{
            window.alert(`Correct! The answer was ${answer}. It took you ${attempts} attempts`);
            running = false;
        }
    }


}