function createSessionCounter() {
    let count = 0;

    return function() {
        count += 1;
        return `Session hits: ${count}`;
    };
}

const sessionA = createSessionCounter();
const sessionB = createSessionCounter();

console.log(sessionA()); 
console.log(sessionB()); 
console.log(sessionA()); 
console.log(sessionB()); 