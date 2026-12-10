let currentTicketNumber=0

function getNextNumber(){
    return ++ currentTicketNumber
}

console.log(`Guest 1, your ticket number is: ${getNextNumber()}`)
console.log(`Guest 2, your ticket number is: ${getNextNumber()}`)
console.log(`Guest 3, your ticket number is: ${getNextNumber()}`)