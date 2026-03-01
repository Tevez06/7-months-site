const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const playground = document.getElementById("playground");
const noteText = document.getElementById("noteText");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const proofText = document.getElementById("proofText");

const pleadLines = [
  "Bebe wag no 😭",
  "Bebe please yes na lang 🥺",
  "Sige na bebe… may chocolate pa 🍫",
  "Bebe, treat kita today 💐",
  "One yes = unlimited cuddles 🧸",
  "Bebe, nahihiya lang yung NO 😆",
  "Last na bebe… YES na talaga 💖",
  "Pretty please bebe ✨"
];

let noMoves = 0;

function placeNoInitial() {
  const rect = playground.getBoundingClientRect();
  const pad = 10;
  const x = rect.width * 0.65;
  const y = rect.height * 0.55;
  noBtn.style.left = Math.min(rect.width - noBtn.offsetWidth - pad, x) + "px";
  noBtn.style.top = Math.min(rect.height - noBtn.offsetHeight - pad, y) + "px";
}

window.addEventListener("load", () => setTimeout(placeNoInitial, 50));
window.addEventListener("resize", () => setTimeout(placeNoInitial, 50));

function moveNoButton() {
  const rect = playground.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const pad = 10;
  const maxX = rect.width - btnRect.width - pad;
  const maxY = rect.height - btnRect.height - pad;

  const x = pad + Math.random() * Math.max(0, maxX - pad);
  const y = pad + Math.random() * Math.max(0, maxY - pad);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noMoves++;
  noteText.textContent = pleadLines[noMoves % pleadLines.length];
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

yesBtn.addEventListener("click", async () => {
  const now = new Date();
  const stamp = now.toLocaleString();

  proofText.textContent = [
    "✅ Valentine Response: YES",
    `🕒 Time: ${stamp}`,
    "💖 Message: 'Bebe said YES!'",
    "",
    "Tip: Screenshot this as proof 📸"
  ].join("\n");

  modal.classList.remove("hidden");
  burstHearts(28);

  // Sends SMS if backend is running (Step 4)
  try {
    await fetch("/api/valentine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ response: "YES", time: now.toISOString() })
    });
  } catch (err) {
    console.log("SMS backend not running (optional):", err);
  }
});

closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

function burstHearts(count = 20) {
  const hearts = ["💖","💘","💝","💕","🌸","✨","🥰"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "heart";
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = (Math.random() * 100) + "vw";
    el.style.top = (70 + Math.random() * 20) + "vh";
    el.style.fontSize = (14 + Math.random() * 18) + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1800);
  }
}
