fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
        return response.json();
    })
    .then((post) => {
        console.log(`Post Title: ${post.title}`);

        return post.userId;
    })
    .then((userId) => {
        console.log(`Associated User Account: ${userId}`);
    })
    .catch((error) => {
        console.log("Pipeline failed:", error);
    });