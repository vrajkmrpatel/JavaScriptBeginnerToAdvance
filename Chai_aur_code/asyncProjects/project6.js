// Random color generator

const radnomColor = function () {
    // Hex color range
    const hex = "0123456789ABCDEF"

    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }
    console.log(color);
    return color;
}

// console.log(radnomColor());
let intervalId;
const startChangingColor = function () {
    if (!intervalId) {
        intervalId = setInterval(changeBgColor, 1000)
    }
    function changeBgColor() {
        document.body.style.backgroundColor = radnomColor();

    }
}
const stopChangingColor = function () {
    clearInterval(intervalId)
    intervalId = null;
}


// start button
document.querySelector('#start').addEventListener('click', startChangingColor)

//stop button 
document.querySelector('#stop').addEventListener('click', stopChangingColor)