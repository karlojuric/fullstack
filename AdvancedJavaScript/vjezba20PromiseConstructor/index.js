//Nova instanca promise construktora koja ima 2 parametra
const promise = new Promise((resolve,reject)=>{
    //math random treba vratit manje od 0.6 ako je manje true ako je vise false
    const succeess= Math.random() > 0.5 
    //odlucivanje ocemo resoolvat ili rejectat 
    if(succeess){
        resolve('Operacija uspjesna')
    }else{
        reject('Operacija neuspješna')
    }
}) 

//egzekucija konstuktroa u

try{
    const response=await promise
    console.log(response)
}catch(err){
    console.log(err)
}