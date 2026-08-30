const buildUrl = (domain) => (route) => (id) =>
    `https://${domain}/${route}/${id}`;

const fetchUser = buildUrl("api.github.com")("users");

console.log(fetchUser(42));