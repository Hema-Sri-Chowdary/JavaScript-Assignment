
const countdown = require("./js1");
const singleUser = require("./js2");
const multipleUsers = require("./js3");
const invalidUser = require("./js4");

async function main() {

    console.log("\nQ1: Countdown");
    await countdown();

    console.log("\nQ2: Fetch Single User");
    await singleUser();

    console.log("\nQ3: Fetch Multiple Users");
    await multipleUsers();

    console.log("\nQ4: Fetch Invalid User");
    await invalidUser();
}

main();
