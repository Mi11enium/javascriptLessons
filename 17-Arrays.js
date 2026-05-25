


let numbers = [1, 2, 3, 4, 5];
console.log(numbers);

let fruits = ['Apple', 'Banana', 'Grapes'];
console.log(fruits);


let cars = new Array('Ford', 'Mazda', 'Mercedes');
console.log(cars);

console.log(cars[0]);
cars[0] = 'Honda';
console.log(cars[0]);
console.log(cars);

fruits.push('Cherry');
console.log(fruits);

console.log(fruits.length);


let x;
for(x in fruits) {
    console.log(fruits[x]);
}

for(x of fruits) {
    console.log(x);
}
