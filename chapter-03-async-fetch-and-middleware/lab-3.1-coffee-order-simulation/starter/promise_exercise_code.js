/**
 * Simulated Database/Machine function
 * @param {string} drink - The name of the drink
 */
const brewCoffee = (drink) => {
    return new Promise((______, ______) => {
        console.log(`Starting the machine for: ${drink}...`);

        // Simulate a 3-second brewing process
        setTimeout(() => {
            const outOfStock = ["Espresso", "Latte"].includes(drink) === false;

            if (outOfStock) {
                // 1. Trigger the failure state with a message "Out of stock"
                ______________________; 
            } else {
                // 2. Trigger the success state with an object { item: drink, status: "ready" }
                ______________________;
            }
        }, 3000);
    });
};

// Consumption using .then() / .catch()
brewCoffee("Latte")
    .then((result) => console.log("Success:", result))
    .catch((err) => console.error("Failed:", err));