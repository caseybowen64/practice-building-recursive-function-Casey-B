// Recursion Practice:


// Instructions
// Build a recursive function to reverse a string.

// Tasks
// 1. Write a function named reverseString that takes a string as input.
// 2. The function should:
// ○ Return the string itself if it contains only one character (base case).
// ○ Use recursion to reverse the string by concatenating the last character
// of the string with the result of the recursive call on the remaining part
// of the string (recursive case).
// 3. Test the function with various string inputs to verify its correctness.


// Example Inputs and Outputs:
// reverseString("hello"); // Outputs: "olleh"
// reverseString("recursion"); // Outputs: "noisrucer"
// reverseString("a"); // Outputs: "a"
// reverseString(""); // Outputs: ""


function reverseString(input) {
    const inLen = input.length;
    if (input.length ===0) {
        return console.log("You need to input a string with a length of at least 1.");
    }
    if (input.length===1) {
        return input;
    } 

    let newString = "";
    newString = input[input.length-1] + reverseString(input.slice(0,-1));
    return newString;
    
}

const sampleReverse = reverseString("Sample");

console.log("Sample")
console.log(sampleReverse);
