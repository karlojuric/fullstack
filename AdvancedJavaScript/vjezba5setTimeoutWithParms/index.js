

function logAnswer(answer, points){
    console.log(`The answer is ${answer} of course! If u got that right give yoursef ${points} points`)
}

console.log("What is the capital of Croatia")

const questionTimer=setTimeout(logAnswer, 3000, "Zagreb",10)

document.getElementById("stop").addEventListener("click",function(){
     clearTimeout(questionTimer)
     console.log("Cancelling...")

})