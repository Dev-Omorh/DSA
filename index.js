const form = document.getElementById("resultForm")

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const newResult = {
        student: document.getElementById("student").value,
        subject: document.getElementById("subject").value,
        score: document.getElementById("score").valueAsNumber
    };

    console.log(newResult)
});