async function compileSystemMetrics() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
    );

    const data = await response.json();

    const incomplete = data.filter(
        (item) => item.completed === false
    );

    const count = incomplete.length;

    console.log(
        `System Health Check -> Incomplete Workload Remaining: ${count} elements.`
    );
}

compileSystemMetrics();