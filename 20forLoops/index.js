//for loop = repeat some code a LIMITED amount of times

for(let i = 10; i > 0; i--){
    //console.log("Hello");
    console.log(i);
}

console.log("HAPPY NEW YEAR!");

//Continue and break

for(let j =1; j <= 20; j++){
    if(j == 13){
        continue;//skips the number 13 and outputs everyting else
        //break; //skips everyting after 12; 1 2 3 4 5 6 7 8 9 10 11 12
    }
    else{
        console.log(j);
    }
}