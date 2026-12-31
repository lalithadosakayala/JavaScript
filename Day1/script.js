// var a = 10
// var b = 2.45678
// var c = "gorilla"
// var d = "katappa"
// var e = true
// var f 
// var g = null
// console.log(typeof a);
// console.log(typeof b);
// console.log(typeof c);
// console.log(typeof d);
// console.log(typeof e);
// console.log(typeof f);
// console.log(typeof g);

//Functions
//Declaration
//function myFun(a, b) {
    //console.log(a-b);
//}
//myFun(2,45);

//Expression
//const add = function (a, b) {
  //  console.log(a+b);
//}
//add(10,5);


//Arrow

//const add = (a, b) => {
  //  console.log(a+b);
//}
//add(20, 6);

//const add = (a, b) => a + b

//console.log(add(2, 1));

//Arrays
//let arr = new Array()
let arr = [6, 16, 25, 5, 13,]
//console.log(arr);

//for(let i = 0; i < arr.length; i++) {
  //  console.log(arr[i]);
//}

//HOF
//arr.forEach((v, i, a) => {
  //  console.log(v, i , a);
//})

//let newArr = arr.map(val => val)
//let newArr = arr.filter(val => val % 2 === 0)
//console.log(newArr); 

let arr1 = [100, 200]
let newArr = [...arr, 230, ...arr1]
console.log(newArr);

