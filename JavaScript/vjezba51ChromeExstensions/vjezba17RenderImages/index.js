const imgs=[
    "image1.svg",
    "image2.svg",
    "image3.svg"
]

const container=document.getElementById("container")

function renderImages(){
    let imgsDOM=""
    for(let i=0;i<imgs.length;i++)
    {
        imgsDOM +=`<img alt="Radnici firme" class="team-img" src="${imgs[i]}">`
    }
    container.innerHTML=imgsDOM
}

renderImages()