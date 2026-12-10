let hasCompletedCOurse=true
let givesCertificate=true

//if this is true           and  this is true run function
if(hasCompletedCOurse===true &&givesCertificate===true )
    {
        generateCertificate()
    }

function generateCertificate(){
    console.log("Generating certificate")
}


let hasSolvedChallagne = false
let hasHintsLeft=false

if(hasSolvedChallagne===false&&hasHintsLeft===false){
    showSolution()
}

function showSolution(){
    console.log("Rjesenje")
}