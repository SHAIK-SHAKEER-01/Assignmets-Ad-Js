//TASK 3.1 Immutable E-Commerce Cart




// // 1. Add item
// const addItem = (cart, item) => [...cart, { ...item }];

// // 2. Remove item
// const removeItem = (cart, itemId) => cart.filter(item => item.id !== itemId);

// // 3. Update quantity
// const updateQuantity = (cart, itemId, newQty) =>
//   cart.map(item => item.id === itemId ? { ...item, quantity: newQty } : item);






//TASK 3.2 Pure Student Grade Processor


// function updateUserTheme(user, newTheme) {
//   return {
//     ...user,
//     profile: {
//       ...user.profile,
//       theme: newTheme
//     }
//   };
// }


// const originalUser = { profile: { theme: 'dark' }, id: 101 };
// const updatedUser = updateUserTheme(originalUser, 'light');

// console.log(updatedUser.profile.theme);  //light
// console.log(originalUser.profile.theme);  //dark
// console.log(originalUser === updatedUser);  //false





//TASK 3.4 Custom Pipe



// const pipe = (...fns) => (initialValue) => 
//   fns.reduce((acc, fn) => fn(acc), initialValue);

// // Test Pipeline:
// const clean = pipe(
//   val => val.trim(),
//   val => val.toLowerCase(),
//   val => val.replaceAll(" ", "-")
// );

// console.log(clean("  Hello Advanced JS  ")); // "hello-advanced-js"







