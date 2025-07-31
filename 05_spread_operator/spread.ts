const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const array3 = [...array1, ...array2];
//le spread operator permet de deverser les elements d'un tableau dans un autre tableau

console.log(array3); // [1, 2, 3, 4, 5, 6]
// le spread operator permet aussi de copier un tableau dans un autre tableau
const array4 = [...array1];
console.log(array4); // [1, 2, 3]

//le spread operator peut aussi etre utilise pour copier un objet dans un autre objet
const obj1 = { a: 1, b: 2 };
const obj3 = { c:8, d: 9 };
const obj2 = { ...obj1, c: 3 };
console.log(obj2); // { a: 1, b: 2, c: 3 }
//le spread operator peut aussi etre utilise pour copier un objet dans un autre objet
const obj4 = { ...obj1, ...obj3 };
console.log(obj4);



