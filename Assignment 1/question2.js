function executeSecureGatewayCall(transactionAmount) {
    return new Promise((resolve, reject) => {

        if (transactionAmount > 0) {
            setTimeout(() => {
                const confirmation =
                    `TXN-${Math.floor(Math.random() * 100000)}`;

                resolve(confirmation);
            }, 1000);
        } else {
            reject("Transaction failed: Null value detected.");
        }

    });
}

executeSecureGatewayCall(0)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Gateway connection terminated.");
    });


executeSecureGatewayCall(150)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Gateway connection terminated.");
    });