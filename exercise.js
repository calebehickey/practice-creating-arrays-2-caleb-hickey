// Task 1: Initialize the Array
// 1. Create an array with a size of seven.
// 2. Fill all slots with the string "Hello"using .fill
// 3. Log your array and confirm it has seven elements, all set to"Hello".


let taskOneArray = Array(7).fill("Hello");
console.log(taskOneArray);


// Task 2: Update the Array
// 1. Now, fill only part of the array with a diﬀerent string or number using
// .fill. For example, you might fill it with “Hi” or 2 or 5. You will need to
// decide how many slots in the array to change.
// 2. Log your new changes.


let taskTwoArray = Array(5).fill("Hi",2,4);
console.log(taskTwoArray);


// Task 3: Populate the Array with a for Loop
// 1. 2. 3. Create a new array with a size of five.
// Using a for Loop, assign each slot a numeric value that is index * 10
// Log your results to confirm the array contains the correct values: 0, 10, 20,
// 30, 40.


letThreeArray = Array(5);
for (let i = 0; i < letThreeArray.length; i++) {
 letThreeArray[i] = i * 10};
console.log(letThreeArray);