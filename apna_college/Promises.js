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

function getData(dataId, getNextData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", dataId);
      resolve("success");
      reject("error");
      if (getNextData) {
        getNextData();
      }
    }, 2000);
  });
}

// Async-await
async function getAllData() {
  console.log("getting data1...");
  await getData(1); 
  console.log("getting data2..."); 
  await getData(2);
  console.log("getting data3..."); 
  await getData(3);
  console.log("getting data4..."); 
  await getData(4);
}

// converting getAllData() function to IIFE - Imediately invocked Function expression

// (async () => {
//   console.log("getting data1...");
//   await getData(1); 
//   console.log("getting data2..."); 
//   await getData(2);
//   console.log("getting data3..."); 
//   await getData(3);
//   console.log("getting data4..."); 
//   await getData(4);
// })();

// getData(1).then((res) => {
//   console.log(res);
//   getData(2).then((res) => {
//     console.log(res);
//   });
// });

// Promise chaining
// getData(1)
//   .then((res) => {
//     return getData(2);
//   })
//   .then((res) => {
//     return getData(3);
//   })
//   .then((res) => {
//     console.log(res);
//   });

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

function asyncFunc1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data1");
      resolve("success");
    }, 4000);
  });
}

function asyncFunc2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data2");
      resolve("success");
    }, 4000);
  });
}

// console.log("fetching data1...");
// let p1 = asyncFunc1();
// p1.then((res) => {
//   console.log("fetching data2...");
//   let p2 = asyncFunc2();
//   p2.then((res) => {});
// });

// console.log("fetching data1...");
// asyncFunc1().then((res) =>{
//   console.log("fetching data2...");
//   asyncFunc2().then((res) => {})
// });

// Async - await
// Always it returns a Promise
// await pauses the execution of its surrounding async function until the promise is settled.

async function hello() {
  console.log("Hello");
}

function api() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("weather data");
      resolve(200);
    }, 2000);
  });
}

async function getWeatherData() {
  await api(); //1st
  await api(); //2nd
}

 
