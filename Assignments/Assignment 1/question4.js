fetch("https://jsonplaceholder.typicode.com/users/2")
    .then((response) => {
        return response.json();
    })
    .then((user) => {
        console.log(`Account Name: ${user.name}`);

        return fetch(
            `https://jsonplaceholder.typicode.com/todos?userId=${user.id}`
        );
    })
    .then((response) => {
        return response.json();
    })
    .then((todos) => {
        console.log(`Total To-Do Elements: ${todos.length}`);
    })
    .catch((error) => {
        console.log("Request failed:", error);
    });