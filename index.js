// const form = document.getElementById("resultForm")

// form.addEventListener("submit", function (event) {
//     event.preventDefault();

//     const newResult = {
//         student: document.getElementById("student").value,
//         subject: document.getElementById("subject").value,
//         score: document.getElementById("score").valueAsNumber
//     };

//     console.log(newResult)
// });


const form = document.getElementById("resultForm");

form.addEventListener("submit", function (event){
    event.preventDefault();

    const newResult = {
    class: document.getElementById("class").value,
    color: document.getElementById("color").value,
    age: document.getElementById("age").valueAsNumber

    };

    console.log(newResult);

    });

