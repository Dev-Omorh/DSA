const API = "https://localhost:3000";

async function loadResult() {
  const respone = await fetch(API + "/api/result");
  const result = await respone.json();
  console.log(results);
}