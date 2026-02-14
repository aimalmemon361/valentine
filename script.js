let messageIndex = 0;

// The “No” button text cycles
const messages = [
  "Are you sure?",
  "Really sure??",
  "Pookie please...",
  "Just think about it!",
  "If you say no I will be really sad...",
  "I will be very sad...",
  "I will be VERY sad...",
  "Ok fine... I’ll stop asking 😔",
  "Just kidding, say yes ❤️"
];

// Your NO gifs (local files)
let noGifs = ["assets/no1.gif", "assets/no2.gif", "assets/no3.gif", "assets/no4.gif", "assets/no5.gif"];

// Shuffle once so it feels random each load
noGifs = noGifs.sort(() => Math.random() - 0.5);
let gifIndex = 0;

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");
  const mainGif = document.getElementById("mainGif");

  // Change NO text (full sentence will show once CSS allows wrapping)
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  // Swap gif each time NO is clicked
  mainGif.src = noGifs[gifIndex];
  gifIndex = (gifIndex + 1) % noGifs.length;

  // Grow YES button
  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = (currentSize * 1.35) + "px";
  yesButton.style.padding = "18px 32px";

  // Eventually remove NO so there’s “no choice”
  const yesWidth = yesButton.getBoundingClientRect().width;
  if (yesWidth > 420) {
    noButton.style.display = "none";
  }
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}