const inputNumberEl = document.getElementById("input-number")
const convertBtn = document.getElementById("convert-btn")

const lengthResultEl = document.getElementById("length-result")
const volumeResultEl = document.getElementById("volume-result")
const massResultEl   = document.getElementById("mass-result")

// Pomoćna funkcija: zaokruži na 3 decimale
function round3(num) {
    return Number(num.toFixed(3))
}

// Konverzije za zadani broj
function convertAll() {
    const value = Number(inputNumberEl.value)

    // Length
    const metersToFeet = round3(value * 3.281)
    const feetToMeters = round3(value / 3.281)
    lengthResultEl.textContent =
        `${value} meters = ${metersToFeet} feet | ` +
        `${value} feet = ${feetToMeters} meters`

    // Volume
    const litersToGallons = round3(value * 0.264)
    const gallonsToLiters = round3(value / 0.264)
    volumeResultEl.textContent =
        `${value} liters = ${litersToGallons} gallons | ` +
        `${value} gallons = ${gallonsToLiters} liters`

    // Mass
    const kilosToPounds = round3(value * 2.204)
    const poundsToKilos = round3(value / 2.204)
    massResultEl.textContent =
        `${value} kilos = ${kilosToPounds} pounds | ` +
        `${value} pounds = ${poundsToKilos} kilos`
}

// Klik na gumb pokreće sve konverzije
convertBtn.addEventListener("click", convertAll)
