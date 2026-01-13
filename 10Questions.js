// * Q1 : Write a function that takes a string and returns it reversed .
// * Example: Input: "hello" Output: "olleh"

function reverseString(string) {
  let result = "";
  for (let char of string) {
    // console.log(char, result);
    result = char + result;
  }
  return result;
}

const reversed = reverseString("hello");
console.log(reversed);

// * Q2 : Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
// * Example: Input: "programming" Output: 3

function countVowels(string) {
  let count = 0;
  let vowels = "aeiou";
  for (let char of string.toLowerCase()) {
    // console.log(vowels.includes(char));
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

const vowelCount = countVowels("programming");
console.log(vowelCount);

// * Q3 : Write a function that checks if a string is a palindrome (reads the same forward and backward).
// * Example: Input: "madam" Output: true Input: "hello" Output: false

function isPalindrome(string) {
  const words = string.split("");
  const reversed = words.reverse().join("");
  // console.log(reversed);
  return string === reversed;
}

const isSame = isPalindrome("hello");
console.log(isSame);

// * Q4 : Write a function that takes an array of numbers and returns the largest number.
// * Example: Input: [5, 1, 9, 3] Output: 9

function findMaximum(arr) {
  let maximum = arr[0];
  for (let num of arr) {
    if (num > maximum) {
      maximum = num;
    }
  }
  return maximum;
}

const maximum = findMaximum([5, 1, 9, 3]);
console.log(maximum);

// * Q5 : Write a function that removes all duplicate numbers from an array.
// * Example: Input: [1, 2, 2, 3, 4, 4]  Output: [1, 2, 3, 4]

function removeDuplicates(array) {
  let result = [];
  for (let i = 0; i < array.length; i++) {
    // console.log(i, array[i], result.includes(array[i]));
    if (!result.includes(array[i])) {
      result.push(array[i]);
    }
  }
  return result;
}

const duplicate = removeDuplicates([1, 2, 2, 3, 4, 4]);
console.log(duplicate);

// * Q6 : Write a function that returns the sum of all numbers in an array.
// * Example: Input: [1, 2, 3, 4] Output: 10

function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}
const sum = sumArray([1, 2, 3, 4]);
console.log(sum);

// * Q7 : Write a function that returns all even numbers from a given array.
// * Example: Input: [1, 2, 3, 4, 5, 6] Output: [2, 4, 6]

function findEvenNumbers(arr) {
  let result = [];
  for (let num of arr) {
    if (num % 2 === 0) {
      result.push(num);
    }
  }
  return result;
}

const evenNumbers = findEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(evenNumbers);

// * Q8 : Write a function that capitalizes the first letter of each word in a string.
// * Example: Input: "hello world" Output: "Hello World"

function capitalizeWords(str) {
  let result = [];
  let words = str.split(" ");
  for (let word of words) {
    result.push(word[0].toUpperCase() + word.slice(1));
  }
  return result.join(" ");
}

const capitalized = capitalizeWords("hello world");
console.log(capitalized);

// * Q9 : Write a function that calculates the factorial of a number using a loop.
// * Example: Input: 5 Output: 120

function getFactorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}

const factorialNumber = getFactorial(5);
console.log(factorialNumber);

// * Q10 : Write a function that prints numbers from 1 to 20.
// * Example: For multiples of 3, print "Ping" For multiples of 5, print "Pong" For multiples of both 3 and 5, print "PingPong" If the number is not a multiple of 3 or 5, print the number itself

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

console.log(pingPong());