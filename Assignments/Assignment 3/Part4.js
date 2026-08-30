//TASK 4.1 Curried API Endpoint Builder


// const buildEndpoint = (protocol) => (domain) => (apiVersion) => (route) =>
//   `${protocol}://${domain}/${apiVersion}/${route}`;

// const buildHttpsMyApiV2 = buildEndpoint("https")("api.example.com")("v2");

// console.log(buildHttpsMyApiV2("users")); 
// // Outputs: "https://api.example.com/v2/users"

// console.log(buildHttpsMyApiV2("products")); 
// // Outputs: "https://api.example.com/v2/products"






//TASK 4.2 Curried Predicate Generator



// const hasPropertyEqual = (key) => (expectedValue) => (obj) =>
//   Boolean(obj && obj[key] === expectedValue);
// const users = [
//   { id: 1, name: "Alice", role: "admin" },
//   { id: 2, name: "Bob", role: "user" },
//   { id: 3, name: "Charlie", role: "admin" },
//   { id: 4, name: "Dave", role: "guest" }
// ];

// const isAdmin = hasPropertyEqual("role")("admin");

// const activeAdmins = users.filter(isAdmin);

// console.log(activeAdmins);
// Outputs:
// [
//   { id: 1, name: 'Alice', role: 'admin' },
//   { id: 3, name: 'Charlie', role: 'admin' }
// ]







//TASK 4.3 Generic Curry Utility



// function curry(fn) {
//   return function curried(...args) {
//     if (args.length >= fn.length) {
//       return fn(...args);
//     }
//     return (...nextArgs) => curried(...args, ...nextArgs);
//   };
// }

// //Test
// const add3 = (a, b, c) => a + b + c;
// const curriedAdd = curry(add3);

// console.log(curriedAdd(1)(2)(3)); // 6
// console.log(curriedAdd(1, 2)(3)); // 6









//TASK 4.4 Partial Application Discount Utility



// function applyTaxAndDiscount(taxRate, discountRate, price) {
//   const discounted = price * (1 - discountRate);
//   return Number((discounted * (1 + taxRate)).toFixed(2));
// }

// const partial = (fn, ...fixedArgs) => (...remainingArgs) => 
//   fn(...fixedArgs, ...remainingArgs);

// const calculateStandardStorePrice = partial(applyTaxAndDiscount, 0.18, 0.10);

// console.log(calculateStandardStorePrice(100)); // 106.2
// console.log(calculateStandardStorePrice(250)); // 265.5





