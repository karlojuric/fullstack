import http from 'node:http'

const PORT=8000

//metoda za kreiranje servera
const server= http.createServer((req,res)=>{
    res.write('This is some data \n')
    //end metoda koja salje datu preko http i enda response
    res.end('Hello from server!', 'utf8',()=>console.log('response end'))
})
//listen metoda koja prikazuje rezultat
server.listen(PORT, () => console.log(`Server running on port: ${PORT}`))
 