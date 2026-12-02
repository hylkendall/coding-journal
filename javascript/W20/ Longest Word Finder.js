function findLongestWordLength(sentence) {
    // let lengths = [];
    //     for (const word of sentence.split(" ")) {
    //     lengths.push(word.length);
    //     }
    // return Math.max(...lengths);

    let  longest = 0;
    for (const word of sentence.split(" ")) {
        if (word.length > longest) {
            longest = word.length;
        }
    }
    return longest;
}
console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog"));