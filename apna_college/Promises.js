// Asynchronous Programming

// function hello() {
//   console.log("hello");
// }

// console.log("one")
// console.log("two")

// // runs parallely and do not wait for the later instruction.
// setTimeout(() => {
//     console.log("setTimeOut Example");
// }, 3000);

// console.log("three")
// console.log("four")

function sum(a, b) {
  console.log(a + b);
}
function calculator(a, b, sumCallBack) {
  sumCallBack(a, b);
}

// calculator(1, 2, sum);

// function getData(dataId, getNextData) {
//   // 2s

//   setTimeout(() => {
//     console.log("data", dataId);
//     if (getNextData) {
//       getNextData();
//     }
//   }, 2000);
// }

// callback hell Problem
// Nested callbacks stacked below one another forming a pyramid structure.
// this style of programming becomes difficult to understand & manage.
// getData(1, () => {
//     console.log("getting data2...");
//     getData(2, () => {
//         console.log("getting data3...");
//         getData(3, () => {
//             console.log("getting data4...");
//             getData(4);
//         });
//     });
// });

// Solution :- Promises
// Promise is for "eventual" completion of task. It is an object in JS.
// It is a solution to callback hello.

// Three fields of Promises
// Pending, Fulfilled (resolved), Rejected

// let promise = new Promise((resolve, reject) => {
//   console.log("I am a promise");
//   // resolve("success");
//   reject("some error ocured");
// });

// function getData(dataId, getNextData) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//     //   console.log("data", dataId);
//     //   resolve("success");
//     reject("error")
//       if (getNextData) {
//         getNextData();
//       }
//     }, 5000);
//   });
// }


// Promises .then() & .catch()

// if promise is fulfilled --> .then()
// if promise is rejected --> .catch()

// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("I am a promise");
//         // resolve("success");
//         reject("network error");
//     });
// };

// let promise = getPromise();
// // executed when resolve() hit
// promise.then((res) => {
//     console.log("promise fulfilled", res);
// });

// // when reject() hit
// promise.catch((err) => {
//     console.log("rejected", err);
// });

