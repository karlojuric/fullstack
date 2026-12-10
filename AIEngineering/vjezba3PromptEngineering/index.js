import OpenAI form 'openai'

const openai= new OpenAI({
    dangeruslyALlowBrowser:true
})


const messages=[
{
    role:'system',
    content: 'You are helpfull assistant that explains things in language a 10-year old can understand. Your answrrs are always less then 100 words'
},
{
    role:'user',
    content:'what is quantum computing'
}
]

const response = await openai.chat.completions.create({
    model:'gpt-4',
    messages:messages
})