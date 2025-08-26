const clock = document.querySelector('#clock')
function myTime(){
  
  let time = new Date()
  clock.innerHTML = time.toLocaleTimeString();
  console.log(time.toLocaleTimeString());
}

setInterval(myTime,1000)