//TASK 5.1 Closure State


// function createCounter() {  
//   let count = 0;  
//   return () => ++count;  
// }  
// const a = createCounter();  
// const b = createCounter();  
// console.log(a());  //1
// console.log(a());  //2
// console.log(b());  //1
//Calling const a = createCounter() instantiates a distinct count variable initialized to 0
//First a() increments its isolated count to 1 and returns it.
//Second a() increments that same isolated count to 2 and returns it.
//Calling const b = createCounter() creates an entirely separate lexical scope containing its own independent count variable initialized to 0.
//Calling b() increments b's isolated count to 1, completely unaffected by any previous calls to a().








//TASK 5.2 Shared vs Separate References




// const user = { profile: { theme: "dark" } };  
// const copy = { ...user };  
// copy.profile.theme = "light";  
// console.log(user.profile.theme);  // light
// //creates a new object container for top-level properties, but leaves nested objects copied by reference
// // Both user.profile and copy.profile point to the exact same object in memory.







//TASK 5.3 Composition Order


// const addOne = x => x + 1;  
// const double = x => x * 2;  
// const result = [addOne, double].reduce((value, fn) => fn(value), 3);  
// console.log(result);  //8

// //begins with an initial accumulator value of 3
// //addOne(3), returning 4
// //double(4), returning 8