fetch('https://api/dog.ceo/api/breeds/image/random')
    .then(response=>response.json)
    .then(data=>console.log(data))
    .catch(err=>{
        console.log(err)
        throw new Error('This is an error!')
    })
    .finally(()=>console.log('This operation comopleated'))
//drugi nacin
    try{
        const response= fetch('https://api/dog.ceo/api/breeds/image/random')
        const data= await response.json()
        console.log(data)
    }catch(err){
        console.log(err)
    }finally{
    console.log('This operation comopleated')
    }