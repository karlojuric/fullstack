// Dohvaćamo HTML elemente za rezultat Home i Guest
let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")

// Čuvamo trenutne rezultate za Home i Guest
let homeScore = 0
let guestScore = 0

// Dodaje +1 bod Home ili Guest timu
function plus1(team) {
    if (team === "home") {
        homeScore += 1
        homeScoreEl.textContent = homeScore
    } else if (team === "guest") {
        guestScore += 1
        guestScoreEl.textContent = guestScore
    }
    updateLeader()
}

// Dodaje +2 boda Home ili Guest timu
function plus2(team) {
    if (team === "home") {
        homeScore += 2
        homeScoreEl.textContent = homeScore
    } else if (team === "guest") {
        guestScore += 2
        guestScoreEl.textContent = guestScore
    }
    updateLeader()
}

// Dodaje +3 boda Home ili Guest timu
function plus3(team) {
    if (team === "home") {
        homeScore += 3
        homeScoreEl.textContent = homeScore
    } else if (team === "guest") {
        guestScore += 3
        guestScoreEl.textContent = guestScore
    }
    updateLeader()
}

// Resetira rezultat, period i faulove na početne vrijednosti
function newGame() {
    homeScore = 0
    guestScore = 0
    period = 0
    fouls = 0
    homeScoreEl.textContent = homeScore
    guestScoreEl.textContent = guestScore
    periodEl.textContent = period
    foulsEl.textContent = fouls
    updateLeader()
}

// Ažurira koji tim je u vodstvu i dodaje/miče highlight klasu
function updateLeader() {
    // makni highlight sa oba tima
    homeScoreEl.classList.remove("leader")
    guestScoreEl.classList.remove("leader")

    // ako Home vodi, highlight na Home
    if (homeScore > guestScore) {
        homeScoreEl.classList.add("leader")
    }
    // ako Guest vodi, highlight na Guest
    else if (guestScore > homeScore) {
        guestScoreEl.classList.add("leader")
    }
    // ako su jednaki, nitko nije leader
}

// Dohvaćamo HTML elemente za period i faulove
let periodEl = document.getElementById("period")
let foulsEl = document.getElementById("fouls")

// Čuvamo trenutni period i broj faulova
let period = 1
let fouls = 0

// Povećava period za 1 i prikazuje ga
function nextPeriod() {
    period += 1
    periodEl.textContent = period
}

// Povećava broj faulova za 1 i prikazuje ga
function addFoul() {
    fouls += 1
    foulsEl.textContent = fouls
}
