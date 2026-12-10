
let errorParagraf = document.getElementById("error")
console.log(errorParagraf)


function purchase(){
    console.log("button clicked")
    errorParagraf.textContent="Something went wrong, please try again"
}