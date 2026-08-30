const dbCart = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 1500 }
];

function applyStoreDiscount(cart, discountRate) {
    return cart.map(item => ({
        ...item,
        price: item.price * (1 - discountRate)
    }));
}

const discountedCart = applyStoreDiscount(dbCart, 0.10);

console.log(discountedCart);
console.log(dbCart[0].price);