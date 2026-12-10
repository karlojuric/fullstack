//FUNKCIJA ZA UČITAVANJE SLIKE - Vraća Promise koji se resolve-a kad se slika učita
function getImagePromise(url){
    return new Promise((resolve,reject)=>{
        // setTimeout simulira delay 
        setTimeout(()=>{
            // Kreiramo novi HTML Image element
            const img= new Image()
            img.src=url // Postavljamo URL slike
            img.alt='scenic image'
            img.addEventListener('load',()=>resolve(img))   // Kad se slika uspješno učita, resolve Promise s img elementom
            img.addEventListener('error',()=>reject(new Error(`Failed to load image ${url}`))) // Ako slika ne može biti učitana, reject Promise s error porukom
        }, 500)// Čekamo 500ms prije početka učitavanja
    })
}
//ARRAY SA URL-OVIMA SLIKA - Tri slike koje želimo učitati
const images= [
    'https://scrimba.com/links/advancedjs-resources-images-scenic1',
    'https://scrimba.com/links/advancedjs-resources-images-scenic2',
    'https://scrimba.com/links/advancedjs-resources-images-scenic3'
]

//ASYNC FUNKCIJA ZA PRELOAD SVIH SLIKA - Učitava sve slike paralelno
async function preloadImages(imageUrlArr) {
    const imgContainer=document.getElementById('img-container')// Container gdje ćemo prikazati slike
    const uploadContainer=document.getElementById('upload-container') // Upload forma koju ćemo sakriti

    // Mapiramo svaki URL u Promise (pozivamo getImagePromise za svaku sliku)
    const promise= imageUrlArr.map((url)=>getImagePromise(url))

        // Promise.all čeka da se SVI Promise-i resolve-aju (sve slike učitaju)
        // await pauzira izvršavanje dok sve slike nisu učitane

    try{
        const results=await Promise.all(promise)
        console.log('All images loaded successfully')
        uploadContainer.style.display='none' // Sakrivamo upload container
        imgContainer.style.display='grid'   // Prikazujemo img container
        results.forEach((img)=>imgContainer.appendChild(img))  // Za svaku učitanu sliku, dodajemo je u DOM
    }catch(err){
        console.log(err)
    }
}

//EVENT LISTENER - Kad korisnik klikne button, poziva se preloadImages funkcija
document.getElementById('submit-imgs').addEventListener('click',()=>preloadImages(images))

