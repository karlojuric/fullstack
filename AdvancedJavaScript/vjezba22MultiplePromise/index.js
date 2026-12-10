//funkcija koja vraca promise 50 posto vremena
function createPromise(){
    return new Promise((resolve,reject)=>{
        const success=Math.random() > 0.5
        if(success){
            resolve("Uspjesno")
        }else{
            reject("Neuspjesno")
        }
    })
}

//koristimo promise.all za dobijanje arraya svih resolved promisa 
try{
    const promise1=createPromise()
    const promise2=createPromise()
    const promise3=createPromise()
    const result= await Promise.all([promise1,promise2,promise3])
    console.log(result)
}catch(err){
    console.log(err)
}