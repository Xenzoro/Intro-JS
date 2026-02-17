// Get the form element from the HTML
// getElementById finds an element with the specified id
const form = document.getElementById("form");

// Get the paragraph element where we'll display the result
const resultElement = document.getElementById("result");

// Add an event listener to the form that listens for submit events
// When the form is submitted (user clicks button or presses Enter), this function runs
form.addEventListener("submit", function(event) {
  // Prevent the default form submission behavior
  // Without this, the page would reload when the form is submitted
  event.preventDefault();

  // Get the input elements from the form
  // These are the text fields where users type their words
  const nounInput = document.getElementById("noun");
  const verbInput = document.getElementById("verb");
  const adjectiveInput = document.getElementById("adjective");

  // Get the values (text) that the user typed into each input field
  // .value property gets the current text from an input element
  const noun = nounInput.value;
  const verb = verbInput.value;
  const adjective = adjectiveInput.value;

  // Create the sentence using the user's inputs
  // We use template literals (backticks `) for cleaner string formatting
  // Template literals allow us to embed variables directly using ${variable} syntax
  // This is more readable and streamlined than using + for concatenation

  // Capitalize the first letter of the verb and add "ing" to it
  // verb.charAt(0) gets the first character, .toUpperCase() capitalizes it
  // verb.slice(1) gets the rest of the verb starting from position 1
  // Then we add "ing" to the end
  const capitalizedVerb = verb.charAt(0).toUpperCase() + verb.slice(1);

  // Create the sentence - the verb is already capitalized at the beginning
  const sentence = `${capitalizedVerb}ing ${adjective} ${noun} is the real test of character. #LifeRules`;

  // Old sentences (commented out):
  // const sentence = `The ${adjective} ${noun} had one goal: to ${verb}. What happened next was unexpected.`;
  // const sentence = "The " + adjective + " " + noun + " had one goal: to " + verb + ". What happened next was unexpected.";

  // Display the sentence in the result paragraph element
  // textContent sets the text that appears inside the HTML element
  resultElement.textContent = sentence;

  // Clear the input fields after displaying the sentence
  // Setting .value to an empty string clears the text from each input
  nounInput.value = "";
  verbInput.value = "";
  adjectiveInput.value = "";

  // Log to console for debugging
  console.log("Form submitted! Generated sentence: " + sentence);
});
