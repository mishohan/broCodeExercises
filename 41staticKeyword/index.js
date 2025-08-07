//static = keyword that defines properties or methods that
//         belong to a class itself rather than the objects
//         created from that class(class owns anything static, not the objects)


//ex1
class Mathutil{
    static PI = 3.14159;

    static getDiameter(radius){
        return radius * 2;
    }
    static getCurcumference(radius){
        return 2 * this.PI * radius;
    }
    static getArea(radius){
        return this.PI * radius *radius;
    }
}

console.log(Mathutil.PI);
console.log(Mathutil.getDiameter(10));
console.log(Mathutil.getCurcumference(10));
console.log(Mathutil.getArea(10));

//ex2
class User{

    static userCount = 0;

    constructor(username){
        this.username = username;
        User.userCount++;
    }


    static getUserCount(){
        console.log(`There are ${User.userCount} users online`)
    }
    sayHello(){
        console.log(`Hello, my username is ${this.username}`)
    }
}

const user1 = new User("Spongbob");
const user2 = new User("Patrick");
const user3 = new User("Sandy");


console.log(user1.username);
console.log(user2.username);
console.log(user3.username);

user1.sayHello();
user2.sayHello();
user3.sayHello();

User.getUserCount();

console.log(User.userCount);