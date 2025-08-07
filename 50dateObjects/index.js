//Date Objects = Objects that contain values that represent dates
//               and times. These date objects can be changed and formatted



//ex1
//Date(year, month, day, hour, minute, second, ms)

const date = new Date(2024, 0, 1, 2, 3, 4, 5);
//const date = new Date('2024-01-02T12:00:00Z');
//const date = new Date(1700000000000);

console.log(date);


const year = date.getFullYear();
const month = date.getMonth();
const day = date.getDate();
const hour = date.getHours();
const minutes = date.getMinutes();
const seconds = date.getSeconds();
const dayofWeek = date.getDay();

console.log(year);
console.log(month);
console.log(day);
console.log(hour);
console.log(minutes);
console.log(seconds);
console.log(dayofWeek);




//ex2
const dates = new Date();

dates.setFullYear(2024);
dates.setMonth(0);
dates.setDate(1);
dates.setHours(2);
dates.setMinutes(10);
dates.setSeconds(0);

console.log(dates);


//ex3
const date1 = new Date('2023-12-31');
const date2 = new Date('2024-01-01');

if(date2 > date1){
    console.log('Happy New Year!');
}