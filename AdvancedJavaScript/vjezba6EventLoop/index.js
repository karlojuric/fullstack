const start=performance.now()

setTimeout(()=>{
    const end=performance.now()
    console.log(`Execution time: ${end-start} miliseconds`)
},1000)

for(let i= 0;i<10000;i++){
    let answer = i*20000/67.8*(45.7/3.2)
}