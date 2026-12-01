// const button = document.getElementById("btn")

// const message = document.getElementById("message");

// const title = document.getElementById("title")
// button.addEventListener("click", function () {
//   title.textContent = "Good Luck Lade"
//   message.textContent = "Helo, class!"
//   message.classList.toggle("highlight");
// })



const input = document.getElementById("nameInput")
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("studentList");

addBtn.addEventListener("click", function () {

  const name = input.value;
  if (name === "") {
    return;
  }

  const item = document.createElement("li");
  item.textContent = name;
  list.appendChild(item);
  input.value = "";
});