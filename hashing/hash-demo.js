const crypto = require("crypto");

function hashPassword(password, salt) {
    return crypto.scryptSync(password, salt, 64).toString("hex");
}

const password = "teacher123";

//const saltA = crypto.randomBytes(16).toString("hex")
const saltA = "myspecialSalt"
const saltB = crypto.randomBytes(16).toString("hex");

console.log("Salt B:", saltB);

// console.log("Salt A:", hashPassword(password, saltA).slice(0, 16));
// console.log("Salt B:", hashPassword(password, saltB).slice(0, 16));
// console.log("Salt A again:", hashPassword(password, saltA).slice(0, 16));