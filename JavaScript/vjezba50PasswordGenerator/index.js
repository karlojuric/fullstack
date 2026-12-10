// Dohvaćamo HTML elemente koje koristimo u aplikaciji
const passwordOneEl = document.getElementById("password-one")
const passwordTwoEl = document.getElementById("password-two")
const generateBtn = document.getElementById("generate-btn")
const lengthInput = document.getElementById("length-input")
const includeNumbersEl = document.getElementById("include-numbers")
const includeSymbolsEl = document.getElementById("include-symbols")

// Skupovi znakova: mala, velika slova, brojevi i simboli
const lettersLower = "abcdefghijklmnopqrstuvwxyz"
const lettersUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const numbers      = "0123456789"
const symbols      = "!@#$%^&*()-_=+[]{};:,.<>?/"

// Sastavlja konačan skup znakova prema odabranim opcijama
function buildCharacterSet() {
    let chars = lettersLower + lettersUpper
    if (includeNumbersEl.checked) chars += numbers
    if (includeSymbolsEl.checked) chars += symbols
    return chars
}

// Generira jednu lozinku zadane duljine
function generateSinglePassword(length) {
    const chars = buildCharacterSet()
    let pwd = ""
    for (let i = 0; i < length; i++) {
        const index = Math.floor(Math.random() * chars.length)
        pwd += chars[index]
    }
    return pwd
}

// Čita duljinu, provjerava granice i upisuje dvije lozinke u divove
function generatePassword() {
    let len = parseInt(lengthInput.value, 10)
    if (isNaN(len) || len < 4) len = 4
    if (len > 32) len = 32

    passwordOneEl.textContent = generateSinglePassword(len)
    passwordTwoEl.textContent = generateSinglePassword(len)
}
// Funkcija koja svijetli box 600ms kad se klikne (kao kopirano)
function markAsCopied(box) {
    box.classList.add("copied")
    setTimeout(() => box.classList.remove("copied"), 600)
}
// Event listeneri za klik na password boxove - svijetle na klik
passwordOneEl.addEventListener("click", () => markAsCopied(passwordOneEl))
passwordTwoEl.addEventListener("click", () => markAsCopied(passwordTwoEl))

// Funkcija koja kopira lozinku + prikazuje poruku + svijetli box
async function copyPassword(box) {
    try {
        // Kopiranje u clipboard
        await navigator.clipboard.writeText(box.textContent)
        
        // Poruka da je kopirano (nestaje nakon 2s)
        const message = document.createElement("div")
        message.textContent = "Copied to clipboard!"
        message.style.cssText = `
            position: fixed; top: 20px; right: 20px; 
            background: #22c55e; color: white; 
            padding: 12px 20px; border-radius: 8px; 
            font-weight: 600; z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `
        document.body.appendChild(message)
        setTimeout(() => message.remove(), 2000)
        
        // Vizualni feedback na boxu
        box.classList.add("copied")
        setTimeout(() => box.classList.remove("copied"), 600)
    } catch (err) {
        console.error("Copy failed:", err)
    }
}

// Event listeneri za klik na password boxove
passwordOneEl.addEventListener("click", () => copyPassword(passwordOneEl))
passwordTwoEl.addEventListener("click", () => copyPassword(passwordTwoEl))


// Povezivanje klika na gumb s generiranjem lozinki
generateBtn.onclick = generatePassword
