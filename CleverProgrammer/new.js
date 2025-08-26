// console.log('Hello Mom')

// food = Number(prompt('How much your food costs?'))

// tipPercentage = Number(prompt('tip %?'))/100
// tipAmount = food * tipPercentage

// total = food + tipAmount

// console.log('tip Amount', tipAmount)
// console.log('total', total)

// Math.random()

// Math.random() *3


// //conditional satements

// let weather = prompt('How is the weather?')

// if(weather == 'rainy'){
//   console.log("Grab your umbrella!!!")

// }
// else{
//   console.log("Grab your sunglasses!!!")
// }

// //functions

function sayMyname(name) {
    console.log(name)
}

// sayMyname("Vraj");

function greeeting(name) {

    let greet = 'Hi ' + name + ', Nice to meet you!'

    // Using backticks you can make parameters dynamics in quotes
    // let greet = `Hello ${name}, How are you?`
    console.log(greet)
}

// greeeting('Parshwa')


// // function sum(a, b) {

// //     // return 
// //     return a + b
// // }

// //sum(1,2) //no output
// // console.log(sum(1,2)) // 3
// // num1 = sum(1, 2)
// // console.log(num1) //3


// //funciton tipAmount total calculator

// // function calculateFoodTotal(food, tip) {

// //     let tipPercentage = tip / 100
// //     let tipAmount = food * tipPercentage
// //     let total = sum(food, tipAmount)
// //     return total
// // }

// // console.log(calculateFoodTotal(300,20))

// //ES6
// //Arrow functions =>
// //arrow functions with explicit return 

// const sumArrow = (a, b) => {
//     return a + b
// }

// // console.log(sumArrow(10,50))

// //arrow functions with implicit return 
// //IMPORTANT: For implicit return, remove curly braces

// const sumImpli = (a,b) => a + b

// // console.log(sumImpli(10,20))

//Arrays 
//indexing starts from zero 
// const groceries = ['bananna','apple','mango','grapes']

// // console.log(groceries)

// // //grabe the third item
// // console.log(groceries[3])

// //push the item at the end
// groceries.push('cookie')
// // console.log(groceries)

// groceries.push('blueberry','avacado')
// console.log(groceries)


//Array slice method
// start from 0 inclusive and up to 2 => [0,1]
// groceries.slice(0,2)

// console.log(groceries.slice(1,4))

//INDEX OF METHOD
// console.log(groceries.indexOf('mango'))

//length method
// console.log('Length of the Array is',groceries.length)


// OBJECTS

const person = {
    name: 'leonardo',
    shirt: 'white'
}

//access notation .dot
// console.log(person.name)
// console.log(person.shirt)

// // access using bracket
// console.log(person['name'])
// console.log(person['shirt'])

//assign objects
person['phone'] = '1-222-333-444'
// console.log(person.phone)

// console.log(person)

// OBJECT 2
// objects are key value pair
const person2 = {
    name: 'Vraj',
    surname: 'Patel',
    phone: '1-222-333-444',
    shirt: 'black'
}
// console.log(person2)



//ES6 Arrow function
//Object
//templet
const introducer = (name, shirt) => {
    const person = {
        name: name,
        shirt: shirt,
        assets: 100000,
        liability: 50000,
        //method
        networth: function () {
            return this.assets - this.liability
        }
    }
    const intro = `Hi, my name is ${person.name} and the color of my shirt is ${person.shirt} and my net worth is ${person.networth()} Rupees`

    return intro
}

// console.log(introducer('Vraj','Black'))
// console.log(introducer('leonardo','Pink'))


// For Loops

const groceries = ['bananna', 'apple', 'mango', 'grapes',]

// for (let i = 0; i < groceries.length; i++) {

//     console.log(i, groceries[i])

// }

// for (const fruits of groceries) {
//     console.log(fruits);
// }


// const numbers = [1, 2, 3, 4, 5, 6]
// let doubleNum = []
// for (const num of numbers) {
//     console.log(num)
//     doubleNum.push(2 * num)
// }

// console.log(doubleNum)

const double = (numbers) => {
    let result = []
    for (const number of numbers) {
        result.push(number ** 2)
    }
    return result
}

// console.log(double([1, 2, 3, 4, 5, 6]))


// how many letters in a phrase

const howManyLetters = (phrase) => {

    let result = 0
    // for in prints indexes
    for (const letter in phrase) {
        console.log(Number(letter) + 1)
        result = Number(letter) + 1
    }

    return { result }

    //for of prints letters itself
    // for (letter of phrase) {
    //     console.log(letter)
    // }
}
// const phrase = prompt('write your phrase')

// console.log(howManyLetters(phrase))


//sum of all the elements in the array
// [1, 2, 3, 4, 5]

// const sumArray = (numbers) => {
//     let result = 0

//     //for loop 
//     for (const number of numbers) {
//         console.log(number)
//         result += number
//     }

//     return {result}  //returning object
// }
// const nums = [1, 2, 3, 4, 5]
// console.log(sumArray(nums))


// Finding Max number from the array
// const Max = (num) => {

//     let result = num[0];

//     //loop
//     for (const number of num) {

//         if (number > result)
//             result = number
//     }
//     return { result }

// }

// const num = [1, 2, 3, 4, 3211, 454, 12, 22, 18, 89, 5, 90]
// console.log(Max(num))



//Return letter frequency from the phrase

const letterFrequency = (phrase) => {

    //letterFrequency('haha') returns => {'h':2 ,'a':2}
    console.log(phrase)

    //empty object
    let frequency = {}

    //loop

    for (const letter of phrase) {
        //check if letter exist in frequency??
        if (letter in frequency) {

            //increament the value by one
            frequency[letter] += 1
        } else {
            //otherwise set the value to 1
            frequency[letter] = 1
        }


    }
    return frequency
}

// const phrase = 'Hello, My name is Vraj! haha!'
// console.log(letterFrequency(phrase))


//increamental operators
//++ +=





// //return Word Frequency!!
//wordFrequency('lol haha lol') returns => {'lol': 2, 'haha':1}
const wordFrequency = (phrase) => {
    // console.log(phrase)
    // let frequency = {}

    // String method Split(' ')
    //which split the phrase by space' ' and make word array 

    //words array with word of phrase
    //whatever we keep in split method it splits phrase by that word and make array
    const words = phrase.split(' ');

    // //for loop
    // for (const word of words) {

    // console.log(word)

    //     if (word in frequency) {
    //         frequency[word] += 1
    //     } else {
    //         frequency[word] = 1
    //     }

    // }
    // return frequency

    return letterFrequency(words)

}
// const phrase = prompt('write your sentence')
// console.log(wordFrequency(phrase))


//Higher order functions
// map method - loops and returns an array
// filter - loops and returns an array of matching condition


// [1, 2, 3, 4, 5].map(number => {
//     console.log(number)
//     // console.log('haha')
// })

// let result = [1, 2, 3, 4, 5].map(number => number * 2)

const doubleMap = (numbers) => {
    return numbers.map(number => number * 2)
}
// console.log(doubleMap([1, 2, 3]))

// Filter Method 
// const filter = (numbers, greaterThan) => {

//     return numbers.filter(number => number > greaterThan)
// }

const nums = [1, 2, 3, 4, 5, 6]
// console.log(nums.filter(num => num >4 || num < 2))


const actors = [
    { name: 'akshay', networth: 200000 },
    { name: 'varun', networth: 100 },
    { name: 'salman', networth: 450000 },
    { name: 'johncena', networth: 490000 },
    { name: 'johnwick', networth: 5000000 },
]
// console.log(actors.filter(actor => actor.networth > 100))



let names = actors.map(actor => actor.name).join(',')
// console.log(names)


// Reduce() Method

//sum all of the net worth




// DOM MANUPULATION

// DOM stands for Document object Module
// whatever happens on the document level is dom

// let title = document.getElementById('title')
// console.log('before:',title.innerText)
// const message = 'Goodbye my lover!'
// title.innerText = message
// console.log('after:',title.innerText)

// title.innerHTML = `<p>${message}</p>`

// title.style.backgroundColor = 'red'


// RANDOM FRUIT GENERATOR
// const randomFruit = (fruits) => {
//     let randomNum = Math.floor(Math.random() * fruits.length)
//     console.log(randomNum);
//     return fruits[randomNum];
// }

// let fruits = ['bananna', 'apple', 'mango', 'grapes']

// console.log(randomFruit(fruits))


// WEATHER SCORER
// rainy (1), sunny (-1), overcast(0)

// const weatherScorer = (weather) =>{
//     let score;

//     if(weather == 'rainy'){
//         score = 1;
//     }
//     else if(weather == 'sunny'){
//         score = -1;
//     }
//     else{
//         score = 0;
//     }
//     return score;
// }
// let userinput = prompt("What's the Weather? ");
// console.log(weatherScorer(userinput))








