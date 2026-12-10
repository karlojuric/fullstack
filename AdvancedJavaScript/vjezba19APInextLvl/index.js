
try{
    const response=await fetch('https://apis.scrimba.com/jsonplaceholder/posts',
        {
            method:'POST',
            //headers objekt 
            headers: {
                    'Content-Type': 'application/json'
             },
            body:JSON.stringify({
                title:'Holiday Nightmares',
                body:'WHen i was kindnapped in Scotland...',
                userID:100
            })
        })
    if(!response.ok){
        throw new Error('There was a problem with the API')
    }//AKO je okej postavljamo const da stora datu, await response i poziva json metodu iz Json stringa i pretvrara ga u jawascript objekt
    const data = await response.json()
    console.log(data)
}catch(err){
    console.log(err)
}
