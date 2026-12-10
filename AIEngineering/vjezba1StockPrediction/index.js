import OpenAI from 'openai'
// Importamo objekt 'dates' koji sadrži startDate i endDate za API pozive
import { dates } from './utils/dates.js'

// Array koji će čuvati sve dodane ticker simbole (npr. TSLA, AAPL)
const tickersArr = []

// Dohvaćamo button za generiranje izvještaja
const generateReportBtn = document.querySelector('.generate-report-btn')

// Kad korisnik klikne "Generate Report", poziva se fetchStockData funkcija
generateReportBtn.addEventListener('click', fetchStockData)

// Event listener za formu - dodaje ticker simbole u listu
document.getElementById('ticker-input-form').addEventListener('submit', (e) => {
    e.preventDefault()
    const tickerInput = document.getElementById('ticker-input')
    // Provjerava da li je uneseno minimalno 3 znaka
    if (tickerInput.value.length > 2) {
        generateReportBtn.disabled = false
        const newTickerStr = tickerInput.value
        tickersArr.push(newTickerStr.toUpperCase())
        tickerInput.value = ''
        renderTickers()
    } else {
        // Prikazuje error poruku ako je ticker prekratak
        const label = document.getElementsByTagName('label')[0]
        label.style.color = 'red'
        label.textContent = 'You must add at least one ticker. A ticker is a 3 letter or more code for a stock. E.g TSLA for Tesla.'
    }
})

// Funkcija koja prikazuje sve dodane tickere na ekranu
function renderTickers() {
    const tickersDiv = document.querySelector('.ticker-choice-display')
    tickersDiv.innerHTML = ''
    tickersArr.forEach((ticker) => {
        const newTickerSpan = document.createElement('span')
        newTickerSpan.textContent = ticker
        newTickerSpan.classList.add('ticker')
        tickersDiv.appendChild(newTickerSpan)
    })
}

// Dohvaćamo DOM elemente za loading stanje
const loadingArea = document.querySelector('.loading-panel')
const apiMessage = document.getElementById('api-message')

// Async funkcija koja dohvaća stock podatke sa Polygon API-ja za sve tickere
async function fetchStockData() {
    // Sakriva action panel i prikazuje loading
    document.querySelector('.action-panel').style.display = 'none'
    loadingArea.style.display = 'flex'
    try {
        // Promise.all poziva API za sve tickere paralelno
        const stockData = await Promise.all(tickersArr.map(async (ticker) => {
            const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${dates.startDate}/${dates.endDate}?apiKey=${import.meta.env.VITE_POLYGON_API_KEY}`
            console.log('Fetching URL:', url)
            const response = await fetch(url)
            console.log('Response status:', response.status)
            const data = await response.text()
            console.log('Data:', data)
            const status = await response.status
            if (status === 200) {
                apiMessage.innerText = 'Creating report...'
                return data
            } else {
                loadingArea.innerText = 'There was an error fetching stock data.'
            }
        }))
        // Spaja sve stock podatke i šalje ih OpenAI API-ju
        fetchReport(stockData.join(''))
    } catch(err) {
        loadingArea.innerText = 'There was an error fetching stock data.'
        console.error('error: ', err)
    }
}

// Funkcija koja će koristiti OpenAI API za generiranje izvještaja (treba implementirati)
async function fetchReport(data) {

    const messages=[
        {
            role: 'system',
            contnent: 'Write report describing stocks performacne over last 3 days and recommend wherther to buy hold or sell'
        },
        {
            role: 'user',
            content: data
        }
    ]

    try{
        const openai= new OpenAI({
            apiKey: import.meta.env.VITE_OPENAI_API_KEY,
            dangerouslyAllowBrowser:true
        })
        const response=await openai.chat.completions.create({
            model:'gpt-4o-mini',
            messages:messages,
            temperature: 1.1,
            presence_penalty: 0,
            frequency_penalty: 0
        })
        renderReport(response.choices[0].message.content)
    }catch(err){
        console.log('Error:', err)
        loadingArea.innerText='Unable to acces Ai. Please refresh'
    }
}

// Funkcija koja prikazuje gotov izvještaj na ekranu
function renderReport(output) {
    loadingArea.style.display = 'none'
    const outputArea = document.querySelector('.output-panel')
    const report = document.createElement('p')
    outputArea.appendChild(report)
    report.textContent = output
    outputArea.style.display = 'flex'
}
