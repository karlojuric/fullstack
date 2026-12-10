//

//DOG YEAR CALCULATOR
// let myAge = 24
// let dogYear =7
// let count = myAge*dogYear
// console.log(count)


//specificiramo element koji zelimo uzet s index.html
//document predstavlja index.html
//model predstavlja tu liniju  koju povlacimo iz documenta
let countEl = document.getElementById("count-el")

//dajemo consoli sta da ucita
console.log(countEl)
//postavljanje counta na 0
let count = 0
//funckija za increment
function increment() {
    count +=1
    countEl.innerText = count
}


//document koji povlacimo index.html i model decount-el
let decountEL = document.getElementById("count-el")
//prikaz decountera
console.log(decountEL)
//postavljanje decountera na 0
let decountcount = 0

//funkacija koja decounta
function decrement(){
    count= count-1
    countEl.innerText=count
}

let saveEL = document.getElementById("save-el")
console.log(saveEL)

//funkcija za save
function save(){

    let countStr = count + " - "

    saveEL.textContent += countStr
    //postavljanje na 0 nakon savea
    count =0
    //prikazivanje na stringu
    countEl.textContent=count
    console.log(count)
}
