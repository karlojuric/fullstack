import {EventEmitter} from 'node:events'

const custumerDetails={
    fullName: 'Marko Horvat',
    email: 'marko.horvat@example.com',
    phone: 23132232
}

const emailRequestEmitter= new EventEmitter()

function generateEmail(customer){
    console.log(`Email generated for ${customer.email}`)
}

emailRequestEmitter.on('emailRequest', generateEmail)
emailRequestEmitter.on('emailRequest', ()=>console.log('task assigned'))
emailRequestEmitter.on('emailRequest', ()=>console.log('email logged'))