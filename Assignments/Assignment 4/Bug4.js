const pipe = (...fns) => (val) =>
    fns.reduce((acc, fn) => fn(acc), val);

const addShipping = (price) => price + 50;

const applyTax = (price) => price * 1.18;

const formatCurrency = (price) => `₹${price.toFixed(2)}`;

const calculateTotal = pipe(
    addShipping,
    applyTax,
    formatCurrency
);

console.log(calculateTotal(500));