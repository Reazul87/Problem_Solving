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
