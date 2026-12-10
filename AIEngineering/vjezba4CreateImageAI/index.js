import { OpenAI} from "openai"

const outputImg = document.getElementById('output-img')

const openai=new OpenAI({
    dangerouslyAllowBrowser: true
})

document.getElementById("submit-btn").addEventListener("click",()=>{
    const prompt=document.getElementById("instrutcion").value
    generateImage(prompt)
})


async function generateImage(prompt){
    const response=await openai.images.generate({
        moddel: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: '1024x1024',
        style: 'vivid',
        response_format: 'b64_json'
    })
    console.log(response)
    outputImg.innerHTML= `<img src = "${response.data[0].b64_json}" alt="The Image API Failed">`
}