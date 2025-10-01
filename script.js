let noClickCount = 0;
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const emojiContainer = document.getElementById("emoji-container");
const container = document.querySelector(".container");

const sadEmojis = ["😢", "😭", "💔", "🥀", "🥹"];

noBtn.addEventListener("click", () => {
  noClickCount++;

  // Tambahin emoji sedih jatuh
  const emoji = document.createElement("div");
  emoji.classList.add("emoji");
  emoji.innerText = sadEmojis[Math.floor(Math.random() * sadEmojis.length)];
  emoji.style.left = Math.random() * window.innerWidth + "px";
  emojiContainer.appendChild(emoji);

  // Kalau udah banyak klik no, bikin teks makin sedih
  if (noClickCount % 5 === 0) {
    const newText = document.createElement("p");
    newText.style.color = "white";
    newText.innerText = "Kamu makin tega 😭 (" + noClickCount + "x NO)";
    container.appendChild(newText);
  }
});

yesBtn.addEventListener("click", () => {
  container.innerHTML = `
    <h1>Yeeey! 🎉💖</h1>
    <p id="happyMessage">
      akhirnya🤭, aku udah nungguin kamu dari lama buat bilang ini🥰,<br><br>
      Nggak papa sih, nungguinnya juga worth it sekalii. makasih yaa udah bilang.<br><br>
      Rasanya lega dan happy cekalii, Aku juga sangat cinta kamu, lebih dari yang kamu bayangin.<br><br>
      Semangat terus yaa buat hari ini dan seterusnya ayy!😍😍🥰🤭❤
    </p>
  `;

  // Tambahin confetti banyak
  for (let i = 0; i < 150; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.setProperty("--hue", Math.random());
    confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.body.appendChild(confetti);

    // hapus confetti setelah animasi
    setTimeout(() => confetti.remove(), 5000);
  }
});