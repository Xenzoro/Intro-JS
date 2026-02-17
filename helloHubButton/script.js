
// var is oldschool for js, let is the new way to declare a variable, and const is used for variables that won't change. In this case, we can use let or const for userName, since it won't change.
// var userName = "Jacob"

let userName = "Jacob";
// console.log("Welcome " + userName + " to the world of JavaScript programming!");
//the text is called a string, and the console.log() function is used to print it to the console.

// Get the input field element where the user will type their name
const nameInput = document.getElementById("nameInput");

// Get the button element from the HTML by its ID
// document.getElementById() finds an HTML element with the specified ID
const button = document.getElementById("welcomeBtn");

// Get the paragraph element where we'll display the message
const messageElement = document.getElementById("message");

// Add an event listener to the button that "listens" for click events
// When the button is clicked, the function inside will run
button.addEventListener("click", function() {
  // This function runs when the button is clicked

  // Get the value that the user typed in the input field
  // .value gets the current text from the input element
  const userInputName = nameInput.value;

  // Check if the user actually entered a name (not empty)
  if (userInputName.trim() !== "") {
    // trim() removes extra spaces, !== means "not equal to"
    // If the user entered a name, create a fun personalized message

    // Array of fun message templates to make it more interesting
    const funMessages = [
      "Welcome " + userInputName + "! 🎉 Get ready for an amazing journey!",
      "Hey " + userInputName + "! 🚀 You're awesome!",
      "Greetings " + userInputName + "! 🌟 So glad you're here!",
      "Hello " + userInputName + "! 🎊 Let's have some fun!",
      "Welcome aboard " + userInputName + "! ✨ The adventure begins now!"
    ];

    // Pick a random message from the array
    // Math.random() generates a random number between 0 and 1
    // We multiply by the array length and use Math.floor() to round down to get a random index
    const randomIndex = Math.floor(Math.random() * funMessages.length);
    const selectedMessage = funMessages[randomIndex];

    // Display the selected message on the page
    messageElement.textContent = selectedMessage;

    // Clear the input field after displaying the message
    // Setting .value to an empty string clears the text from the input
    nameInput.value = "";

    // Log to console for debugging
    console.log("Button clicked! Displaying message for: " + userInputName);
  } else {
    // If the input is empty, show a friendly reminder
    messageElement.textContent = "Please enter your name first! 😊";
    console.log("Button clicked but no name was entered.");
  }
});

