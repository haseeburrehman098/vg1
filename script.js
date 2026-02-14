const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// YES button → redirect to love.html
yesBtn.addEventListener("click", () => {
    window.location.href = "love.html";
});

// Hover: move No button + spawn floating romantic heart
noBtn.addEventListener("mouseover", () => {
    moveButton();
    spawnFloatingHeart();
});

// Click on No → also spawn heart
noBtn.addEventListener("click", () => {
    spawnFloatingHeart();
});

// Move No button randomly, keeping it inside screen
function moveButton() {
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Responsive max X/Y
    let maxX = window.innerWidth < 500 ? window.innerWidth - btnWidth - 10 : window.innerWidth - btnWidth - 20;
    let maxY = window.innerHeight < 500 ? window.innerHeight - btnHeight - 10 : window.innerHeight - btnHeight - 20;

    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

// Floating romantic heart messages from No button
function spawnFloatingHeart() {
    const messages = [
        "I knew you loved me 😏❤️",
        "No is impossible 😍",
        "You can’t say no 💕",
        "Bauna loves you too much 😌❤️",
        "You belong to me 😘"
    ];

    let randomMsg = messages[Math.floor(Math.random() * messages.length)];

    // Create heart message element
    const heart = document.createElement("div");
    heart.className = "heartMessage";
    heart.textContent = randomMsg;
    heart.style.left = (noBtn.offsetLeft + noBtn.offsetWidth/2 - 50) + "px";
    heart.style.top = (noBtn.offsetTop - 20) + "px";
    heart.style.position = "fixed";
    heart.style.color = "#ff4b6e";
    heart.style.fontWeight = "bold";
    heart.style.fontFamily = "Poppins, sans-serif";
    heart.style.fontSize = "14px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = 999;
    document.body.appendChild(heart);

    // Animate floating upward
    let pos = 0;
    const id = setInterval(() => {
        pos += 2; // move up
        heart.style.top = (noBtn.offsetTop - 20 - pos) + "px";
        heart.style.opacity = 1 - pos/80;
        if(pos > 80){
            heart.remove();
            clearInterval(id);
        }
    }, 20);
}

/* Floating crystal hearts background */
for (let i = 0; i < 25; i++) {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    heart.style.opacity = Math.random();
    document.body.appendChild(heart);
}
let lastHoverTime = 0; // track last hover

noBtn.addEventListener("mouseover", () => {
    const now = Date.now();
    if (now - lastHoverTime > 800) { // 800ms delay between messages
        moveButton();
        spawnFloatingHeart();
        lastHoverTime = now;
    }
});