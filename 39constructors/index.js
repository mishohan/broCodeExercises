//constructor = special method for defining the properties and methods of objects
//helps create multiple objects automatically

function Car(make , model, year, color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
    this.drive = function(){console.log(`You Drive the ${this.model}`)}
}

const Car1 = new Car("Ford", "Mustang", 2024, "red");
const Car2 = new Car("Chevrolet", "Camaro", 2025, "blue");
const Car3 = new Car("Dodge", "Charger", 2026, "Silver");

console.log(Car1.make);
console.log(Car1.model);
console.log(Car1.year);
console.log(Car1.color);
Car1.drive();

console.log(Car2.make);
console.log(Car2.model);
console.log(Car2.year);
console.log(Car2.color);
Car2.drive();

console.log(Car3.make);
console.log(Car3.model);
console.log(Car3.year);
console.log(Car3.color);
Car3.drive();