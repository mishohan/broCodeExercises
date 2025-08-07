//class = (ES6 feature) provides a more structured and cleaner
//        way to work with objects compared to traditional
//        constructor functions
//        ex. static keyword, encapsulation, inheritance

class Product{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    displayProduct(){
        console.log(`Product: ${this.name}`);
        console.log(`Product: $${this.price.toFixed(2)}`);
    }

    calculateTotal(salesTax){
        return this.price + (this.price * salesTax);
    }
}

const salesTax = 0.05;

const product1 = new Product("Shirt", 19.99);
const total1 = product1.calculateTotal(salesTax);

const product2 = new Product("Pants", 22.50);
const total2 = product2.calculateTotal(salesTax);

const product3 = new Product("Underware", 100.00);
const total3 = product3.calculateTotal(salesTax);

product1.displayProduct();
console.log(`Total Price(with tax): $${total1.toFixed(2)}`);

product2.displayProduct();
console.log(`Total Price(with tax): $${total2.toFixed(2)}`);

product3.displayProduct();
console.log(`Total Price(with tax): $${total3.toFixed(2)}`)