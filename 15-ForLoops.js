
/*

for (){}  main

for (x in fruits) {}   get keys

for (x of fruits) {}   get values

*/

for (let i = 0; i < 5; i++) {
    console.log(i);
}


let fruits = ['Apple', 'Banana', 'Grapes'];

for (x in fruits) {
    console.log(fruits[x]);
}


for (x of fruits) {
    console.log(x);
}