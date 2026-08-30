// 📌 Topic 1: Custom Error Classes & Blueprints (extends Error)
                   
        //    Q1.1 (Create a Blueprint

       class UnauthorizedAccessError extends Error {
    constructor(role) {
        super(`Access denied for user role: ${role}`);
        this.name = "UnauthorizedAccessError";
    }
}

   const error1 = new UnauthorizedAccessError("admin");
    console.log(error1.message); 

        //    Q1.2 (Business Logic Error
            
     class OutOfStockError extends Error {
    constructor(productName, requestedQty) {
        super(
            `Cannot fulfill order: Only ${requestedQty} units requested for ${productName} are currently unavailable.`
        );
        this.name = "OutOfStockError";
    }
}

   const error2 = new OutOfStockError("Laptop", 3);
   console.log(error2.message);

            // Q1.3 — Using super()

            // We use super(message) to call the parent Error class and set the error message. It helps create the custom error object correctly. If we do not use super(), JavaScript will give an error when we try to create the custom error.