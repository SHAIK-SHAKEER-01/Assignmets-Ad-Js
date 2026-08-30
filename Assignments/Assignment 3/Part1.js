// TASK 1.1 Secure Bank Account


// function createSecureAccount(accountHolder, initialDeposit){
//     let balance = initialDeposit;
//     return {
//         deposit: function(amount) {
//             if (amount > 0) {
//                 balance += amount;
//             }
//         },
//         withdraw: function(amount) {
//             if (amount > 0 && amount <= balance) {
//                 balance -= amount;
//             }else {
//                 console.log("Insufficient funds.");
//             }
//         },
//         getAccountSummary: function() {
//             return {
//                 accountHolder: accountHolder,
//                 currentBalance: balance
//             };
//         }
//     };
// }
// const account = createSecureAccount("Asha", 5000);  
// account.deposit(1000);  
// account.withdraw(750);  
// account.getAccountSummary(); // should report the updated balance (5250)

// console.log(account.getAccountSummary()); 








//TASK 1.2 Rate Limiter Closure


// function createRateLimiter(limit, timeWindowMs){
//     let callCount = 0
//     let windowStart = Date.now();
  
//        return  function(){
     
//         const now = Date.now();
//         if (now - windowStart >= timeWindowMs) {
//             windowStart = now;
//             callCount = 0;
//         }
//         if (callCount < limit) {
//             callCount++;
//             return true;
//         }
//         else {
//             return false;
//         }

//     }
  
//         }   
 
// const allowRequest = createRateLimiter(3, 5000);  

// console.log(allowRequest()); // true  
// console.log(allowRequest()); // true  
// console.log(allowRequest()); // true  
// console.log(allowRequest()); // false (limit reached for window
 








// TASK 1.3 Sequence Generator


// function createSequenceGenerator(prefix, startFrom = 1) {
//     let current = startFrom;
//     return function(){
//         let paddedNumber= String(current).padStart(4, "0");
//         let formattedString = `${prefix}${paddedNumber}`;
//         current++;
//         return formattedString;

//     }
// }
// const userId = createSequenceGenerator("USER");  
// console.log(userId()); // USER-0001  
// console.log(userId()); // USER-0002  
// const orderId = createSequenceGenerator("ORDER");  
// console.log(orderId()); // ORDER-0001









//TASK 1.4 Memoization Decorator




// function memoize(fn) {
//     const cache = new Map();
//     return function (...args){
//         const key = JSON.stringify(args);
//         if (cache.has(key)) {
            
//             return cache.get(key);
//         }
//         else {
//         const result = fn(...args);
//         cache.set(key, result);
//         return result;
//         }
//     }
// }
// let calls = 0;  
// const expensive = memoize(x => { calls++; return x * x; });  
// console.log(expensive(5)); // 25 (computed)  
// console.log(expensive(5)); // 25 (cached, calls remains 1)










//TASK 1.5 Once Invocation Guard


// function once(fn) {
//     let hasRun = false;
//     let catchedResult;
//     return function(...args) {
//         if (!hasRun) {
//             hasRun = true;
//             catchedResult = fn(...args);
            
//         }
//         return catchedResult;
//     };

// };





