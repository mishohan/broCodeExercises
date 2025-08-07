//type conversion = change the datatype of a value to another
//                  (strings, numbers, booleans)

/*let age = window.prompt("How old are you?"); //25
age = Number(age); //here Number() function is a type coverser, we are using it as when we input a value in the prompt, it register as a string. so we need to convert it first.
age+=1;
console.log(age, typeof(age));
*/

//converting a string into number and boolean
let x = "pizza";
let y = "pizza";
let z = "pizza";

x = Number(x);
y = String(y);
z = Boolean(z);

console.log(x, typeof x); //NaN 'number'
console.log(y, typeof y); //pizza string
console.log(z, typeof z); //true 'boolean'


//converting empty string into number and boolean
let p = "";
let q = "";
let r = "";

p = Number(p);
q = String(q);
r = Boolean(r);

console.log(p, typeof p); //0 'number'
console.log(q, typeof q); //   string
console.log(r, typeof r); //false 'boolean' //its being used when an user doesn't write anyting into a input prompt and we need to check whether the user assign a value or not, if not, we get; false and use loop to let user type something;

//converting number into string and boolean
let a = "0";
let b = "0";
let c = "0";

a = Number(a);
b = String(b);
c = Boolean(c);

console.log(a, typeof a); //0 'number'
console.log(b, typeof b); //0 string
console.log(c, typeof c); //true 'boolean'

//what about a variable that's not being assigned a value
let u;
let v;
let w;

u = Number(u);
v = String(v);
w = Boolean(w);

console.log(u, typeof u); //NaN 'number'
console.log(v, typeof v); //undefined string
console.log(w, typeof w); //false 'boolean'