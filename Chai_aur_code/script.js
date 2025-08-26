//Dates

// let myDate = new Date()
// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toLocaleString())
// console.log(myDate.toISOString())
// console.log(myDate.toLocaleDateString())
// console.log(myDate.toLocaleTimeString())
// console.log(myDate.toTimeString())

// let createdDate = new Date(2024, 0, 25)
// let createdDate2 = new Date(2024, 0, 25, 5, 30)
// console.log(createdDate.toLocaleString())
// console.log(createdDate2.toLocaleString())
// console.log(createdDate2.toDateString())
// console.log(createdDate.getTime())
// console.log(createdDate2.getTime())
// console.log(createdDate2.getDay())


// let myTimeStamp = Date.now()
// console.log(Math.floor(myTimeStamp / 1000))


let time = document.getElementById('time');

const getTime = () => {
    let myDate = new Date()
    let myTime = myDate.toLocaleTimeString()
    time.innerText = myTime;
    // console.log(myTime)    
}

setInterval(getTime, 1000)

const mySym = Symbol('key1')


// OBJECTS
const Jsuser = {
    name: 'Vraj',
    age: 18,
    [mySym]: "symbol1",
    location: 'Vadodara',
    email: '31vrajpatel@gmail.com',
    logged: true
}

// console.log(Jsuser.email)
// console.log(Jsuser['email'])

// console.log(Jsuser[mySym])

// console.log(Jsuser)

// Jsuser.greeting = function(){
//     console.log("Hello Jsuser");
// }

// Jsuser.greeting2 = function(){
//     console.log(`Hello Jsuser,${this.name}`);
// }

// console.log(Jsuser.greeting());
// console.log(Jsuser.greeting2());
// console.log(Jsuser)


// Sigleton Object
// const tinderUser = new Object()

const tinderUser = {}

tinderUser.id = "123"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = true

// console.log(tinderUser)

const regularUser = {
    email: 'john@gamil.com',
    fullname: {
        userfullname: {
            firstname: 'vraj',
            surname: 'Patel'
        }
    }
}

// // console.log(regularUser.fullname.userfullname.firstname);


// // const obj1 = { 1: "a", 2: "b" }
// // const obj2 = { 3: "a", 4: "b" }

// // // const obj3 = Object.assign({},obj1, obj2)

// // const obj3 = {...obj1, ...obj2}
// // console.log(obj3)

// // console.log(Object.keys(tinderUser))
// // console.log(Object.values(tinderUser))
// // console.log(Object.entries(tinderUser))

// // console.log(tinderUser.hasOwnProperty('isLoggedIn'));


// const course = {
//     coursename: 'Js in hindi',
//     price: 999,
//     courseInstructor: 'hitesh'
// }

// console.log(course.courseInstructor)

//Another method

// const {courseInstructor: instructor} = course

// console.log(instructor)


// {
//     'coursename': 'Js in hindi',
//     'price': 999,
//     'courseInstructor': 'hitesh'
// }


// forEach loop

// const myH1 = document.querySelectorAll('h1')

// myH1.forEach((h1) => {
//     h1.style.backgroundColor = 'magenta'
// })


// HTML Collection

const myList = document.getElementsByClassName('list-item')

const convertedArray = Array.from(myList)

convertedArray.forEach((li) => {
    li.style.color = 'orange'
});



//Functions

function addTwonumbers(num1, num2) {

    let result = num1 + num2
    // console.log(result);

    return result
    // console.log('Hitesh');
}

const ans = addTwonumbers(3, 5)
// console.log("Result",ans)




// DOM - Document Object Model

// let arr = document.getElementsByTagName('h1');

// for (let x = 0; x < arr.length; x++) {
//     arr[x].innerHTML = "Hello"    
// }

const title = document.getElementById('heading')

title.style.color = 'black'
title.style.backgroundColor = 'yellow'

const tag = document.getElementsByTagName('h1')
tag[1].style.backgroundColor = 'green'

const doc = document.getElementById('name')





// const myObj = {
//     value: 0,
//     increament: function () {
//         this.value++
//         return this
//     },
//     double: function () {
//         this.value *= 2
//         return this
//     },
//     getvalue: function () {
//         return this.value;
//     },

// };

// const res = myObj.increament().double().getvalue();
// console.log(res);


// const parent = document.querySelector('.parent')

// console.log(parent);
// console.log(parent.children);
// console.log(parent.children[1].innerHTML);

// for (let i = 0; i < parent.children.length; i++) {
//     parent.children[i].style.color = 'yellow'

// }

// console.log(parent.firstElementChild);
// console.log(parent.lastElementChild);

// const dayOne = document.querySelector('.day')
// console.log(dayOne);
// console.log(dayOne.parentElement);
// console.log(dayOne.nextElementSibling)

//console.log("nodes: ",parent.childNodes)



//  CREATE NEW ELEMENT IN DOM 
// const div = document.createElement('div')
// // console.log(div);

// div.className = "main"
// div.id = Math.round(Math.random() * 10 + 1)
// div.setAttribute("title", "generated title")
// div.style.backgroundColor = '#fff'
// div.style.padding = '12px'
// // div.innerText = "Chai aur Code"
// const addText = document.createTextNode("Chai aur Code")
// div.appendChild(addText)
// document.body.appendChild(div)

// const generateElement = (text, myColor) => {

//     const div = document.createElement('div')
//     div.className = "main"
//     div.id = Math.round(Math.random() * 10 + 1)
//     // div.setAttribute("title", "generated title")
//     div.style.backgroundColor = myColor
//     div.style.padding = '12px'
//     // div.innerText = "Chai aur Code"
//     const addText = document.createTextNode(text)
//     div.appendChild(addText)
//     // document.querySelector('.container').appendChild(div)
//     document.body.appendChild(div)
// }

// const arr1 = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
// const color = ["white", "red", "blue", "yellow", "pink", "green", "aqua"]

// for (let i = 0; i < arr1.length; i++) {
//     generateElement(arr1[i], color[i])
// }

// function addLanguage(language){
//     const li = document.createElement('li')
//     li.innerHTML = `${language}`
//     document.querySelector('.language').appendChild(li)
// }

// addLanguage("Python")
// addLanguage("TypeScript")

// // OPTIMIZED APPROACH

// function addLanOpt(langName){
//     const li = document.createElement('li')
//     li.appendChild(document.createTextNode(langName))
//     document.querySelector('.language').appendChild(li)
// }

// addLanOpt('Java')
// addLanOpt("Swift")


// // Edit Element

// const secLang = document.querySelector('li:nth-child(2)')
// // console.log(secLang)
// // secLang.innerHTML = "Mojo"
// // secLang.innerText = "Mojo"
// const newLi = document.createElement('li')
// newLi.textContent = "Mojo"
// secLang.replaceWith(newLi)

// const firstLang = document.querySelector('li:first-child')
// // console.log(firstLang)
// firstLang.outerHTML = '<li>Go Lang</li>'


// // remove

// const lastlang = document.querySelector('li:last-child')
// // console.log(lastlang);
// lastlang.remove()


// const start = document.getElementById('start')
// const stop = document.getElementById('stop')

// start.addEventListener('click', (e) => {
//     // console.log('start clicked')
//     for (let i = 0; i <= 100000000000000; i++) {
//         if(i == 100000000000000)
//         console.log(i+1)
//      }
//     console.log('Event 1 Complete')
// })

// stop.addEventListener('click', (e) => {
//     // console.log('stop clicked')
//     console.log('Event 2 Complete')

// })



// higher order loops in arrays

// For of

const arr = [1, 2, 3, 4, 5]

// for (const it of arr) {
//     console.log(it);
// }

// const greetings = "Hello World!"
// for (const greet of greetings) {
//     if (greet == ' ') {
//         continue
//     }
//     else
//         console.log(`Each char is ${greet}`);
// }

//Maps

const map = new Map()
map.set('IN','India')
map.set('FR','FRANCE')
map.set('USA','United States of America')

// console.log(map);

// for (const [key,value] of map) {
//     console.log(key,':->', value);
// }

// const myObject = {
//     'game1': 'NFS',
//     'game2': 'Spiderman'
// }

// myObject is not iterable with below syntax
// for (const [key, value] of myObject) {
//     console.log(key,value);
// }
// for (const key in map) {
//     console.log(key);
// }


const myObject = {
    js: 'Javascript',
    cpp: 'C++',
    py: 'Python',
    swift: 'Swift by apple'
}

// For in loop

// for (const key in myObject) {
//    console.log(`${key} shortcut is for ${myObject[key]}`);
// }


const programming = ["js","python","cpp","swift"]

// for (const key in programming) {
//     console.log(programming[key]);
// }


// For Each Loop

const coding = ["js","python","cpp","ruby","swift"]

// console.log(coding);

// coding.forEach(function (item) {
//     console.log(item);
// })

coding.forEach(key => {
    console.log(key);
});

// function printMe(item){
//     console.log(item);
// }

// coding.forEach(printMe)

// coding.push("Matlab")
// console.log(coding.length)


