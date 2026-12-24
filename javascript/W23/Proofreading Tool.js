function isPalindrome(word) {
    return word.toLowerCase().split("").reverse().join("") === word.toLowerCase();
}

// console.log(isPalindrome("racecar")); // true
// console.log(isPalindrome("Level"));   // true
// console.log(isPalindrome("hello"));   // false
// console.log(isPalindrome("a"));       // true


function findPalindromeBreaks(words) {
    const result = [];
    // if (words.length === 0) {
    //     return [];
    // }
    for (let i = 0 ; i < words.length; i++) {
        if (!isPalindrome(words[i])) {
            result.push(i);
        }
    }
    return result;
}

// console.log(findPalindromeBreaks(["racecar", "hello", "level"])); // [1]
// console.log(findPalindromeBreaks(["racecar", "level", "aba"]));   // []
// console.log(findPalindromeBreaks(["cat", "level", "cat"]));       // [0, 2]
// console.log(findPalindromeBreaks([]));                            // []

function findRepeatedPhrases(words, phraseLength) {
    const result = [];
    const phrases = [];
    for (let i = 0; i < words.length - phraseLength + 1 ; i++) {
        phrases.push(words.slice(i, i + phraseLength).join(" "));
    }
    for (let i = 0; i < phrases.length; i++) {
        for (let j = 0; j < phrases.length; j++) {
            if ( j === i ) {
                continue;
            }
            if (phrases[i] === phrases[j]) {
                result.push(i);
                break;
            }
        }
    }
    return result;
}

// console.log(findRepeatedPhrases(["the", "cat", "sat", "the", "cat"], 2));
// // phrases: ["the cat", "cat sat", "sat the", "the cat"]

// console.log(findRepeatedPhrases(["racecar", "hello", "level", "hello"], 1));
// // phrases: ["racecar", "hello", "level", "hello"]

console.log(findRepeatedPhrases(["the", "cat", "sat", "the", "cat"], 2)); // [0, 3]
console.log(findRepeatedPhrases(["ba", "ba", "ba"], 2));                  // [0, 1]
console.log(findRepeatedPhrases(["racecar", "hello", "level", "hello"], 1)); // [1, 3]
console.log(findRepeatedPhrases(["the", "cat"], 2)); // []，框不比数组短，直接返回空
console.log(findRepeatedPhrases(["ba", "ba", "ba", "ba"], 2));
// 现在 [0, 0, 1, 1, 2, 2]，想要 [0, 1, 2]


function analyzeTexts(tests, phraseLength) {
    const result = [];
    for (const text of tests) {
        result.push({repeatedPhrases: findRepeatedPhrases (text, phraseLength), palindromeBreaks: findPalindromeBreaks(text) });
    }
    return result;
}




const texts = [
  ["racecar", "hello", "level", "hello"],
  ["level", "world", "level"],
];

console.log(analyzeTexts(texts, 1));
// [
//   { repeatedPhrases: [1, 3], palindromeBreaks: [1, 3] },
//   { repeatedPhrases: [0, 2], palindromeBreaks: [1] },
// ]

console.log(analyzeTexts([], 1)); // []