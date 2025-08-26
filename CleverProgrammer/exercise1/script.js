let redDiv = document.getElementById('red');
let yellowDiv = document.getElementById('yellow');
let greenDiv = document.getElementById('green');

// redDiv.onclick = () => console.log('red')
// yellowDiv.onclick = () => console.log('yellow')
// greenDiv.onclick = () => console.log('green')

const Squares = document.querySelectorAll('.colorSquare')
console.log(Squares)

// console.log(Squares[0].value)
// console.log(Squares[1].value)
// console.log(Squares[2].value)


//Object for Square
const timesClicked = {'red': 0, 'yellow': 0,'green':0}
//ForEach Loop
Squares.forEach(square =>{
    // console.log(square.value)
    square.onclick = () =>{ 
        timesClicked[square.value] += 1
        square.innerText = timesClicked[square.value]
        // console.log(square.value,"Clicked")
    }
})

function clearScores() {
    timesClicked.red = 0
    timesClicked.yellow = 0
    timesClicked.green = 0
    Squares.forEach(square => {
        square.innerText = ' '
    })
}

const clearBtn = document.getElementById('clear-game')
clearBtn.onclick = () =>  clearScores()