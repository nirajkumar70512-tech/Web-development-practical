const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", () => {
  welcomeMessage.textContent = "Thanks for visiting my portfolio. Have a great day!";
});