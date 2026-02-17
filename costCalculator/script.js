// Function to calculate the total cost of a pizza order
// Parameters: basePrice (starting price), toppingsCount (number of toppings selected), and includeDelivery (boolean)
function calculatePizzaCost(basePrice, toppingsCount, includeDelivery) {
    // Each topping costs $2
    const toppingPrice = 2;

    // Delivery fee is $5
    const deliveryFee = 5;

    // Calculate total: base price + (number of toppings × price per topping)
    let total = basePrice + (toppingsCount * toppingPrice);

    // If delivery is selected, add the delivery fee
    if (includeDelivery) {
        total += deliveryFee;
    }

    // Return the calculated total
    return total;
}

// Get the form element from the HTML
const form = document.getElementById("pizza-order-form");

// Get the paragraph element where we'll display the total cost
const totalDisplay = document.getElementById("total");

// Add event listener to the form for when it's submitted
form.addEventListener("submit", function(event) {
    // Prevent the page from reloading when form is submitted
    event.preventDefault();

    // Get all the topping checkboxes that are checked
    // querySelectorAll finds all elements matching the selector
    // 'input[name="topping"]:checked' means: input elements with name="topping" that are checked
    const selectedToppings = document.querySelectorAll('input[name="topping"]:checked');

    // Count how many toppings were selected using .length property
    const toppingsCount = selectedToppings.length;

    // Get the delivery checkbox element
    const deliveryCheckbox = document.getElementById("delivery");

    // Check if delivery is selected (checkbox is checked)
    const includeDelivery = deliveryCheckbox.checked;

    // Get the size dropdown element
    const sizeDropdown = document.getElementById("size");

    // Get the selected size value (small, medium, or large)
    const selectedSize = sizeDropdown.value;

    // Determine the base price based on the selected size
    let basePrice;
    if (selectedSize === "small") {
        basePrice = 8;
    } else if (selectedSize === "medium") {
        basePrice = 10;
    } else if (selectedSize === "large") {
        basePrice = 12;
    }

    // Call the calculatePizzaCost function to get the total
    const totalCost = calculatePizzaCost(basePrice, toppingsCount, includeDelivery);

    // Display the total cost on the page
    totalDisplay.textContent = `Total Cost: $${totalCost}`;

    // Log to console for debugging
    console.log(`Size: ${selectedSize}, Toppings: ${toppingsCount}, Delivery: ${includeDelivery}, Total: $${totalCost}`);
});

