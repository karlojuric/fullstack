const getSpendAlert=(amount,name)=>{
    if(amount>50){
    return`Warning! ${name} you just spent £${amount}`
}}
console.log(getSpendAlert(51,'Marko'))


const speedWanring= (speed,limit) => { 
    if(speed>limit){
    return `You are driving at ${speed} mph! and the limit is ${limit}`
    }
}
console.log(speedWanring(50,40))

const distanceTraveldMiles=[255, 442, 123, 345, 324, 231]
const distanceTraveldKm=distanceTraveldMiles.map(distance => Math.round(distance*1.6))
console.log(distanceTraveldKm)