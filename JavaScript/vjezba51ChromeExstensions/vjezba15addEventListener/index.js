let data=[
    {
        player:"Marko",
        score:23
    },
    {
        player:"Nora",
        score:32
    }
]

const janeBtn=document.getElementById("jane-btn")

janeBtn.addEventListener("click", function(){
    console.log(data[0])
})