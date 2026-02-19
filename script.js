const container = document.getElementById("cat-container");

// Add multiple floating cats
const catImages = [
    "images/nola.png",
    "images/averyy.png",
    "images/cat1.JPEG",
    "images/cat2.JPEG",
    "images/cat3.JPEG",
    "images/cat4.JPEG",
    "images/cat5.JPEG",
    "images/cat6.JPEG",
    "images/cat7.JPEG",
    "images/cat8.JPEG",
    "images/cat9.JPEG"
];

function spawnCat() {
    const img = document.createElement("img");
    img.src = catImages[Math.floor(Math.random() * catImages.length)];
    img.classList.add("cat");

    // Random vertical position
    img.style.top = Math.random() * 80 + "vh";

    // Random size
    const size = Math.floor(Math.random() * 180) + 120;
    img.style.width = size + "px";

    // Random speed
    const duration = Math.random() * 5 + 5;
    img.style.animationDuration = duration + "s";

    container.appendChild(img);

    setTimeout(() => img.remove(), duration * 1000);
}

// Spawn a new cat every 1 second
setInterval(spawnCat, 1000);

document.getElementById("show-btn").addEventListener("click", () => {
    const img = document.getElementById("surprise-cat");
    const text = document.getElementById("surprise-text");

    const isHidden = img.style.display === "none";

    img.style.display = isHidden ? "block" : "none";
    text.style.display = isHidden ? "block" : "none";
});