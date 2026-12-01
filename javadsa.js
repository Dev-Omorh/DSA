const button = document.getElementById("btn")

const message = document.getElementById("message");

button.addEventListener("click", function () {
  message.classList.toggle("highlight");
})

