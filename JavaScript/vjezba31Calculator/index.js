//postavljamo varijable na te i te brojeve
let num1 = 8
let num2 = 2
//u htmlu prikazujemo varijable na odredjena mjesta
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2

//dohvacamo iz htmla sumu el
let sumEl= document.getElementById("sum-el")

//funkcija za zbroj
function add() {
    //racunica
    let result = num1 + num2
    //prikaz u html
    sumEl.textContent = "Sum: " + result
}

function sub() {
    let result = num1 - num2
    sumEl.textContent = "Sum: " + result
}

function div() {
    let result = num1 / num2
    sumEl.textContent = "Sum: " + result
}

function mult() {
    let result = num1 * num2
    sumEl.textContent = "Sum: " + result
}