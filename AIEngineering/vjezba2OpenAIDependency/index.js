import { AIMLAPI } from '@ai-ml.api/aimlapi-sdk-node';

const openai = new AIMLAPI({
    apiKey: import.meta.env.VITE_AIMLAPI_KEY,
    dangerouslyAllowBrowser: true // Ista opcija kao u običnom SDK-u
});

const messages = [
    {
        role: 'system',
        content: 'You are a helpful general knowledge expert.'
    },
    {
        role: 'user',
        content: 'Who invented the television?'
    }
];

const response = await openai.chat.completions.create({
    model: 'gpt-4o', 
    messages: messages
}); 

// Mala razlika u SDK-u: odgovor je obično na .choices[0]
console.log(response.choices[0].message.content);