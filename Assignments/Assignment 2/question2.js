    // 📌 Topic 2: Error Propagation & Layered Architecture

        //  Q2.1 (Separating Concerns) 

   //   fetchUserData() should not change the DOM. If the fetch fails or the ID is wrong, it should throw an error. The UI handler can then catch the error and decide what to show on the website.

async function fetchUserData(userId) {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${userId}`
    );

    if (!response.ok) {
        throw new Error("User not found");
    }

    const userData = await response.json();

    return userData;
}

fetchUserData(2)
    .then((user) => {
        console.log(user);
    })
    .catch((error) => {
        console.log("Error:", error.message);
    });




            //    Q2.2 (Moving Errors Up)
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

async function validateAge(age) {
    if (age < 18) {
        throw new ValidationError("Age must be 18 or above.");
    }

    return true;
}

async function submitForm() {
    try {
        const result = await validateAge(15);
        console.log(result);
    } catch (error) {
        console.log(error.name);
    }
}

submitForm();

validateAge(20)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error.name);
    });


                //  Q2.3 (Passing Errors Along)


  // You catch an error and re-throw it when you want to handle or log the error in the current function but still let another function handle it later.

//   example 
               
   async function fetchData() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch user");
        }

        return await response.json();

    } catch (error) {
        console.log("API Error:", error.message);
        throw error;
    }
}

fetchData()
    .catch((error) => {
        console.log("Handled by caller:", error.message);
    });