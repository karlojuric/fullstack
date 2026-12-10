
//postavljanje stanja na tru or fols
let hadDiscount = true
//funkcija koja govori if else
function processOrder(){
    //ako je true 
    if (hadDiscount){
        console.log("You get a discount")
    //postavljanje stanja 
        hadDiscount = false
        //ako je false
    }else{
    console.log("You dont get a discount")
}
}
//print
processOrder()
processOrder()