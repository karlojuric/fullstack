fetch('https://dog.ceo/api/breeds/image/random')
    .then(response=>response.json())
    .then(data=>{
        const imageElement=document.createElement('img')
        imageElement.src=data.message
        imageElement.alt='random dog pic'
        document.getElementById('img-container').appendChild(imageElement)
    })

    function generiraj() {
    const imena = ["Nora", "Marko", "Jagor", "Adrian", "Leon", "Patrik", "Miljenko","Bruno"];
    const index = Math.floor(Math.random() * imena.length);
    document.getElementById("display").innerText = imena[index];
}

// Ova linija pokreće funkciju čim se prozor učita
window.onload = generiraj;


