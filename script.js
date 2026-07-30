const openBtn = document.getElementById("openLetter");
const closeBtn = document.getElementById("closeLetter");
const overlay = document.getElementById("overlay");
const hearts = document.getElementById("hearts");

// Open the love letter
openBtn.onclick = () => {
    overlay.style.display = "flex";
    launchConfetti();
};

// Close the love letter
closeBtn.onclick = () => {
    overlay.style.display = "none";
};

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = ["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 250);

// Simple confetti
function launchConfetti() {
    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-20px";
        piece.style.width = "8px";
        piece.style.height = "16px";
        piece.style.background =
            ["#ff4d6d","#ffd166","#ffffff","#ff99c8","#c77dff"][Math.floor(Math.random()*5)];

        piece.style.opacity = "0.9";
        piece.style.zIndex = "9999";
        piece.style.borderRadius = "3px";

        document.body.appendChild(piece);

        let y = -20;
        let x = parseFloat(piece.style.left);

        const speed = 3 + Math.random() * 4;

        const fall = setInterval(() => {
            y += speed;
            x += Math.sin(y / 30);

            piece.style.top = y + "px";
            piece.style.left = x + "px";

            if (y > window.innerHeight + 20) {
                clearInterval(fall);
                piece.remove();
            }
        }, 20);
    }

    // Final surprise
    setTimeout(() => {
        alert("❤️ Happy Girlfriend Day, Sweeta! ❤️\n\nYou are my favorite person, today and always.\n\nForever Yours,\nManish 💖");
    }, 1500);
}