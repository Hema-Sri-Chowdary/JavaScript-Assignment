

async function fetchMultipleUsers() {
    try {
        const responses = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1"),
            fetch("https://jsonplaceholder.typicode.com/users/2"),
            fetch("https://jsonplaceholder.typicode.com/users/3")
        ]);

        const users = await Promise.all(
            responses.map(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                return response.json();
            })
        );

        users.forEach(user => {
            console.log("Name:", user.name);
            console.log("City:", user.address.city);
            console.log("----------------");
        });

    } catch (error) {
        console.log("Unable to load users!");
    }
}

module.exports = fetchMultipleUsers;
