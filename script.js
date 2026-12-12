var lock1 = false;
var lock2 = false;
var lock3 = false;
var lock4 = false;
var lock5 = false;
var lock6 = false;

const hex1 = document.getElementById("hex1");
const hex2 = document.getElementById("hex2");
const hex3 = document.getElementById("hex3");
const hex4 = document.getElementById("hex4");
const hex5 = document.getElementById("hex5");
const hex6 = document.getElementById("hex6");

const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");
const btn6 = document.getElementById("btn6");

function shuffleColors() {
    let hex;
    let locked;
    const hexDict = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
    for (let i = 0; i < 6; i++) {
        switch (i + 1) {
            case 1:
                locked = lock1;
                break;
            case 2:
                locked = lock2;
                break;
            case 3:
                locked = lock3;
                break;
            case 4:
                locked = lock4;
                break;
            case 5:
                locked = lock5;
                break;
            case 6:
                locked = lock6;
                break;
            }
        hex = "#";
        for (let j = 0; j < 6; j++) {
            hex += hexDict[Math.floor(Math.random() * 16)];
        }
        if (!locked) {
            document.body.style.setProperty("--color-" + (i + 1).toString(), hex);
            switch (i + 1) {
                case 1:
                    hex1.textContent = hex;
                    break;
                case 2:
                    hex2.textContent = hex;
                    break;
                case 3:
                    hex3.textContent = hex;
                    break;
                case 4:
                    hex4.textContent = hex;
                    break;
                case 5:
                    hex5.textContent = hex;
                    break;
                case 6:
                    hex6.textContent = hex;
                    break;
            }
        }

    }
}

function toggleLock(identification) {
    switch (identification) {
        case 1:
            lock1 = !lock1;
            if (lock1) {
                btn1.textContent = "Unlock";
            } else {
                btn1.textContent = "Lock";
            }
            break;
        case 2:
            lock2 = !lock2;
            if (lock2) {
                btn2.textContent = "Unlock";
            } else {
                btn2.textContent = "Lock";
            }
            break;
        case 3:
            lock3 = !lock3;
            if (lock3) {
                btn3.textContent = "Unlock";
            } else {
                btn3.textContent = "Lock";
            }
            break;
        case 4:
            lock4 = !lock4;
            if (lock4) {
                btn4.textContent = "Unlock";
            } else {
                btn4.textContent = "Lock";
            }
            break;
        case 5:
            lock5 = !lock5;
            if (lock5) {
                btn5.textContent = "Unlock";
            } else {
                btn5.textContent = "Lock";
            }
            break;
        case 6:
            lock6 = !lock6;
            if (lock6) {
                btn6.textContent = "Unlock";
            } else {
                btn6.textContent = "Lock";
            }
            break;
    }
}

function unlockColors() {
    lock1 = false;
    lock2 = false;
    lock3 = false;
    lock4 = false;
    lock5 = false;
    lock6 = false;
    btn1.textContent = "Lock";
    btn2.textContent = "Lock";
    btn3.textContent = "Lock";
    btn4.textContent = "Lock";
    btn5.textContent = "Lock";
    btn6.textContent = "Lock";
}
 
function copyColors() {
    navigator.clipboard.writeText("Colour palette: " + hex1.textContent + ", " + hex2.textContent + ", " + hex3.textContent + ", " + hex4.textContent + ", " + hex5.textContent + ", " + hex6.textContent).catch(() => window.alert("Failed to copy"));
}

shuffleColors();
