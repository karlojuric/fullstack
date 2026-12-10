const player="Marko"
const opponent="Nora"
const game="Catan"
let points=0
let hasWon=false

points+=10
hasWon=true

if(hasWon){
    console.log(`${player} got ${points} points and won the ${game} game!`)
}else{
    console.log(`The winner is ${opponent}! ${player} you lost the ${game} game!`)
}