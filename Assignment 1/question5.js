async function loadUserDashboardProfile() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/4"
        );

        const user = await response.json();

        console.log(`Name: ${user.name}`);
        console.log(`City: ${user.address.city}`);
        console.log(`Company Division: ${user.company.name}`);

    } catch (error) {
        console.log("Failed to load dashboard profile:", error);
    }
}

loadUserDashboardProfile();