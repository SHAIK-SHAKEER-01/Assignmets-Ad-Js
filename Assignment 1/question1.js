//   QUESTION - 1

function verifyUserCredentials(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === "admin" && password === "secret123") {
                resolve("🔓 Access granted successfully.");
            } else {
                reject("❌ Security violation: Invalid credentials.");
            }
        }, 1500);
    });
}

verifyUserCredentials("admin", "secret123")
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });



     verifyUserCredentials("guest", "wrongpass")
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });




   