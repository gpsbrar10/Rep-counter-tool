let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    // Appends the new count to the existing list
    saveEl.textContent += countStr
    
    // Resets the counter to 0 in logic and on screen
    count = 0
    countEl.textContent = count
}