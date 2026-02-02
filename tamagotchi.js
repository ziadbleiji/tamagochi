let honger = 100;
let slaap = 100;
let geluk = 100;

let isDead = false;
let isBlinking = false;

const hongerElement = document.getElementById("honger");
const slaapElement = document.getElementById("slaap");
const gelukElement = document.getElementById("geluk");

const hongerBar = document.getElementById("hongerBar");
const slaapBar = document.getElementById("slaapBar");
const gelukBar = document.getElementById("gelukBar");

const voerKnop = document.getElementById("voerKnop");
const slaapKnop = document.getElementById("slaapKnop");
const speelKnop = document.getElementById("speelKnop");
const resetKnop = document.getElementById("resetKnop");

const tamaImage = document.getElementById("tamaImage");
const gameOverScreen = document.getElementById("gameOver");

const eatSound = document.getElementById("eatSound");
const actionSound = document.getElementById("actionSound");
const deadSound = document.getElementById("deadSound");

function isReallyDead() {
    return honger === 0 && slaap === 0 && geluk === 0;
}

function updateBars() {
    hongerBar.style.height = honger + "%";
    slaapBar.style.height = slaap + "%";
    gelukBar.style.height = geluk + "%";
}

function updateImage() {
    if (isBlinking || isDead) return;

    if (honger <= 25 || slaap <= 25 || geluk <= 25) {
        tamaImage.src = "leeuw.png";
    } else {
        tamaImage.src = "leeuw.png";
    }
}

function blinkEyes() {
    if (isDead || isBlinking || honger <= 25 || slaap <= 25 || geluk <= 25) return;

    isBlinking = true;
    tamaImage.src = "leeuw_closed.png";

    setTimeout(() => {
        isBlinking = false;
        updateImage();
    }, 150);
}

function smoothToDead() {
    tamaImage.classList.add("fade-out");

    setTimeout(() => {
        tamaImage.src = "leeuw_dood.png";
        tamaImage.classList.remove("fade-out");
        deadSound.currentTime = 0;
        deadSound.play();
        gameOverScreen.style.display = "flex";
    }, 600);
}

voerKnop.onclick = () => {
    if (isDead) return;
    honger = Math.min(100, honger + 10);
    hongerElement.textContent = honger;
    eatSound.currentTime = 0;
    eatSound.play();
    updateBars();
};

slaapKnop.onclick = () => {
    if (isDead) return;
    slaap = Math.min(100, slaap + 10);
    slaapElement.textContent = slaap;
    actionSound.currentTime = 0;
    actionSound.play();
    updateBars();
};

speelKnop.onclick = () => {
    if (isDead) return;
    geluk = Math.min(100, geluk + 10);
    gelukElement.textContent = geluk;
    actionSound.currentTime = 0;
    actionSound.play();
    updateBars();
};

resetKnop.onclick = () => {
    honger = 100;
    slaap = 100;
    geluk = 100;
    isDead = false;

    hongerElement.textContent = honger;
    slaapElement.textContent = slaap;
    gelukElement.textContent = geluk;

    gameOverScreen.style.display = "none";
    tamaImage.src = "leeuw.png";

    updateBars();
};

setInterval(() => {
    if (isDead) return;

    honger = Math.max(0, honger - 5);
    slaap = Math.max(0, slaap - 5);
    geluk = Math.max(0, geluk - 5);

    hongerElement.textContent = honger;
    slaapElement.textContent = slaap;
    gelukElement.textContent = geluk;

    updateBars();

    if (isReallyDead()) {
        isDead = true;
        smoothToDead();
    }
}, 3000);

setInterval(blinkEyes, 4000);

updateBars();
updateImage();




