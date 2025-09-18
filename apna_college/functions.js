// console.log("Functions")

// function myFunction() {
//     console.log("Welcome to Apna College");
// }

// function myFun(msg)
// {
//     // parmeter -> input
//     console.log(msg)
// }

// // myFun("Hello") // argument

// function mySum(x, y) {
//     s = x + y;
//     console.log("before return ");
//     return s;
//     console.log("after return");
// }

// // let val = mySum(3, 4);
// // console.log(val);

// arrow function

// sum function

const mySum = (a, b) => {
  return a + b;
};

// let val = mySum(10, 10);
// console.log(val);

// Practice
// create a function which takes a string as and argument and returns the number of vowels in the string

function isVowel(ch) {
  if (
    ch == "a" ||
    ch == "e" ||
    ch == "i" ||
    ch == "o" ||
    ch == "u" ||
    ch == "A" ||
    ch == "E" ||
    ch == "I" ||
    ch == "O" ||
    ch == "U"
  ) {
    return true;
  }
  return false;
}
function cntVowels(str) {
  let count = 0;
  for (let ch of str) {
    if (isVowel(ch)) {
      count++;
    }
  }
  return count;
}

// console.log(cntVowels("Shradha"));

// forEach loop

// function vs methods
// function are the simpmle balckbox which gives us the output based upon the input provided.
// whereas methods are associated with the specific objects

// example:
//     toUppercase() --- which is associated with only stirng
//     we cannot use this method with arrays or integers..

// syntax : 
// array.forEach(callBackFunction);

// * A callback is a function passed as an argument to another function.

// let arr = [1, 2, 3, 4, 5, 6, 7];

// array.forEach(printVal);

// function printVal(val) {
//     console.log(val)
// }

// async function test() {
//   console.log('A');
//   setTimeout(() => {
//     console.log('B');
//   }, 0);
//   await Promise.resolve();
//   console.log('C');
// }

// test();
// console.log('D');

