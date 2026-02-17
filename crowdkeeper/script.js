// Initialize the count variable starting at 0
// let allows us to change the value later
let count = 0;

// Get the HTML element that displays the count number
// This finds the element with id="count"
const countDisplay = document.getElementById("count");

// Get the Enter button element
// This finds the button with id="increase"
const increaseButton = document.getElementById("increase");

const decreaseButton = document.getElementById("decrease");

const resetButton = document.getElementById("reset");
// Add an event listener to the Enter button
// This "listens" for when the user clicks the button
increaseButton.addEventListener("click", function() {
  // This function runs every time the Enter button is clicked

  // Increase the count by 1
  count++;
  // You could also write this as: count += 1; or count++;

  // Update the display to show the new count
  // textContent changes the text inside the HTML element
  countDisplay.textContent = count;

  // Log to console for debugging
  console.log("Enter button clicked. Count is now: " + count);
});

decreaseButton.addEventListener("click", function() {
    if (count === 0) {
        console.log("Count is already at 0. Cannot decrease further.");
         // Exit the function early if count is 0
    }
    else {
        count--;
        countDisplay.textContent = count;
        console.log("Decrease button clicked. Count is now: " + count);
    }

})

resetButton.addEventListener("click", function() {
    count = 0;
    countDisplay.textContent = count;
    console.log("Reset button clicked. Count reset to: " + count);

})
