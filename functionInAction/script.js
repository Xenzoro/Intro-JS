// Function that takes a name parameter and returns a greeting message
function greetUser(name){
    // Return a greeting message using template literals (backticks, not single quotes)
    // Template literals use backticks ` and ${} to embed variables
    return `Welcome back to JavaScript, ${name}!`;

    // Old version with single quotes (doesn't work - commented out):
    // return 'Welcome back to JavaScript,  ${name} !';
}

// Test the function in console
console.log(greetUser("John"));
//output: Welcome back to JavaScript, John!

// Get the HTML elements we need
// getElementById finds elements by their id attribute
const nameInput = document.getElementById("nameInput");
const greetButton = document.getElementById("greetButton");
const greetingDisplay = document.getElementById("greeting");

// Add event listener to the button
// When the button is clicked, this function runs
greetButton.addEventListener("click", function() {
    // Get the value (text) that the user typed in the input field
    const userName = nameInput.value;

    // Check if the user actually entered a name
    if (userName.trim() !== "") {
        // Call the greetUser function with the user's name
        // The function returns the greeting message
        const greetingMessage = greetUser(userName);

        // Display the greeting message on the page
        greetingDisplay.textContent = greetingMessage;

        // Clear the input field after greeting
        nameInput.value = "";

        // Log to console for debugging
        console.log("Greeting displayed: " + greetingMessage);
    } else {
        // If no name was entered, show a reminder
        greetingDisplay.textContent = "Please enter your name!";
    }
});

// Examples of calling the function (commented out):
// greetUser('Alice');
// greetUser('David');
// greetUser('James');

