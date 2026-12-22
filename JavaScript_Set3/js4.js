
async function fetchInvalidUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/999"
        );

        if (!response.ok) {
            throw new Error("User not found");
        }

        const user = await response.json();

        console.log("User:", user.name);

    } catch (error) {
        console.log("Sorry! The requested user was not found.");
    }
}

module.exports = fetchInvalidUser;
