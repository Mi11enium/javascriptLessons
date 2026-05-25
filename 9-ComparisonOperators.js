
/*
==  equal to 
=== equal value and equal type
!=  not equal to
!== not equal value and type
>   more than
<   less than
>=  more and equal than
<=  less and equal than
?   ternary operator
*/

let x = 10;
let y = '10';

console.log(x == y);
console.log(x === y);
console.log(x != y);
console.log(x !== y);

/* Ternary operator : like if-then-else
takes 3 arguments
condition ? value if true : value if false
*/

let result = x > y ? x : y;
console.log(result);