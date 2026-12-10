function selectItem(item){
    let price=0

    switch(item){
        case 'coffee':
        price=2
        break
         case 'keksi':
        price=10
        break
         case 'mlijeko':
        price=5
        break
         case 'duvan':
        price=20
        break
    }
    return `You seleceted ${item}. That will be $${price}`

 
}
   console.log(selectItem('duvan'))