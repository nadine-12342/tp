//ex1
let fruits = ['pomme', 'banane', 'orange'];
fruits.push('kiwi');
console.log(fruits);
fruits.pop();
console.log(fruits);
fruits.unshift('fraise');
fruits.shift();
console.log(fruits);
//ex2
let nombres = [1, 2, 3, 4, 5];
let doubles = nombres.map(x => x * 2);
console.log(doubles);
//ex3
let pairs = nombres.filter(x => x % 2 === 0);
console.log(pairs);
n = nombres.filter(x => x >=3);
console.log(n);
//ex4
nombres.forEach((val, index) => { console.log("index", index, "=>", val); });
//ex5
let s = nombres.reduce((acc, x) => acc + x, 0);
console.log(s);
//ex final 
let notes = [8, 12, 15, 9, 7, 18];
console.log(notes);
let augmentation = notes.map(x => x * 2);
console.log(augmentation);
let garde = notes.filter(x => x > 10);
console.log(garde);
let total = notes.reduce((acc, x) => acc + x, 0);
let moyenne = total / notes.length;
console.log(moyenne);
