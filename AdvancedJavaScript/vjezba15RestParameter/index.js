function setPremissionLevel(prenussionLevel,...names){

names.forEach((name)=> console.log(`${name} now has ${prenussionLevel} level access.`))
}
setPremissionLevel('admin','Jagor','Marko','Nora')

function getLabelsHtml (text,sender, ...staffObj){
    const labelsHtml =staffObj.map(staffObj=>
       ` <div class="label-card">
            <p>Dear ${staffObj.name}</p>
            <p>${text}</p>
            <p>Best wishes,</p>
            <p>${sender}</p>
        </div>`
       
    )
     return labelsHtml
}

const text='Hvala svima na radu kroz godinu'
const sender='Adrian'

document.getElementById('labels-container').innerHTML=getLabelsHtml(
    text,
    sender,
    {name:'Marko'},
    {name:'Jagor'},
    {name:'Nora'},
    {name:'Leon'},
)