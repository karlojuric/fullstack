//postavljanje prikaza 
let myPoints = 3

//funkcija dodavanja
function add3Points(){
    myPoints += 3
}
//funkcija oduzimanja
function remove1Point(){
    myPoints -= 1
}

//izvrsavanje funkcija
add3Points()
add3Points()
add3Points()
remove1Point()
remove1Point()

//prikaz rezultata
console.log(myPoints)