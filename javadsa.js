const button = document.getElementById("btn")

const message = document.getElementById("message");

const title = document.getElementById("title")
button.addEventListener("click", function () {
  title.textContent = "Good Luck Lade"
  message.textContent = "Helo, class!"
  message.classList.toggle("highlight");
})

