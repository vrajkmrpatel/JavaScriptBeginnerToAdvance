const person = {
  firstName: "Vrajkumar",
  lastName: "Patel",
  age: 23,
  eyeColor: "black",
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
};

// console.log(person)
console.log(person.fullName())

const x = person;
x.age = 10;
// console.log(person)

// Object.create()

const man = Object.create(person);
man.firstName = "Peter";

// console.log(person)
// console.log(man)

// const fruits = [
//   ["apples", 300],
//   ["pears", 900],
//   ["bananas", 500],
// ];

// const myobj = Object.fromEntries(fruits);
// console.log(myobj);

// Object Constructor Functions

function Person(first, last, age, eye) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyeColor = eye;
  //   this.nationality = "English";

  this.fullName = function () {
    return this.firstName + " " + this.lastName;
  };
}

const myFather = new Person("John", "Doe", 50, "blue");
const myMother = new Person("Sally", "Rally", 48, "green");
const mySister = new Person("Anna", "Rally", 18, "green");

// console.log(myFather);

Person.nationality = "English"; // this will not work
// console.log(myFather.nationality);

// To add a new property,
Person.prototype.nationality = "English";
// console.log(myFather.nationality);

// console.log(myFather);
// myFather.nationality = "Indian";
// console.log(myFather);

//Constructor Function Methods
// console.log(myFather.fullName())

// console.log(myMother.fullName())
// myMother.changeName = function (name) {
//     this.lastName = name;
// }
// myMother.changeName("Patel")
// console.log(myMother.fullName());

// console.log(myMother.fullName())
// Person.changeName = function (name) {
//     this.lastName = name;
// };
// // myMother.changeName("Patel") // gives error 
// console.log(myMother.fullName())

// Always do with prototype
// console.log(myMother.fullName())
// Person.prototype.changeName = function (name) { 
//     this.lastName = name;
// };
// myMother.changeName("Patel") // Works well
// console.log(myMother.fullName())



// Function Borrowing
// bind() method :- an object can borrow a method form another object.

const member = {
    firstName: "Hege",
    lastName: "Nilsen",
}

let fullName = person.fullName.bind(member);
// console.log(fullName());

let {firstName, lastName } = member;
// console.log(firstName +" " + lastName);

// Destructuring
// const numbers = [10, 20, 30, 40, 50, 60, 70];

// const [a, b, ...rest] = numbers;

// console.log(a)
// console.log(b)
// console.log(rest)

// Create a Map
const fruits = new Map([
  ["apples", 500],
  ["bananas", 300],
  ["oranges", 200]
]);

// Destructuring
let text = "";
for (const [key, value] of fruits) {
  text += key + " is " + value + ", ";
}

// console.log(text);


// JavaScript Object Iterations

// Methods

// Object.assign()

// Create Target Object
const person1 = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
};

// Create Source Object
const person2 = {firstName: "Anne",lastName: "Smith"};

// Assign Source to Target
Object.assign(person1, person2);

// console.log(person1)

// Object.entries()

let temp = Object.entries(person);

// console.log(temp);


// Adding a new Property

Object.defineProperty(person, "year", {value: 2002});
console.log(person)
