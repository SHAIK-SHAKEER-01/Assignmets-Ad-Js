// 📌 Topic 3: Graceful Degradation & Fallback Strategies

    //   Q3.1 (Setting Defaults)

   const user = {
    name: '',
    avatar: null,
    settings: undefined
};

const userName = user.name || 'Anonymous';
const userAvatar = user.avatar ?? 'default-avatar.png';
const userSettings = user.settings ?? { theme: 'light' };

console.log(userName);
console.log(userAvatar);
console.log(userSettings);


    //    Q3.2 (Showing Different UI Errors)


    class InvalidInputError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidInputError";
    }
 }

  class ProductNotFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = "ProductNotFoundError";
    }
 }

 try {
    throw new InvalidInputError("Invalid input");
  } catch (error) {

    if (error instanceof InvalidInputError) {
        console.log("orange");

    } else if (error instanceof ProductNotFoundError) {
        console.log("red");

    } else {
        console.log("generic");
    }
 } 