let pleyer1Time = 102
let pleyer2Time = 107

function getFastesRaceTime(){
    if(pleyer1Time<pleyer2Time){
        return pleyer1Time
    }else if(pleyer2Time<pleyer1Time){
        return pleyer2Time
    }else{
        return pleyer1Time
    }
}

let fastesRace = getFastesRaceTime()
console.log(fastesRace)

function getTotalRaceTime(){
    return pleyer1Time+pleyer2Time
}
let totalTime= getTotalRaceTime()
console.log(totalTime)