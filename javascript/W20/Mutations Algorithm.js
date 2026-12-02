function mutation(arr) {
    for (const letter of arr[1].toLowerCase()) {
        if (arr[0].toLowerCase().includes(letter) === false) {
            return false;
        }
    }
    return true;
}

console.log(mutation(["hello", "neo"]))
console.log(mutation(["hello", "hey"]))
console.log(mutation(["zyxwvutsrqponmlkjihgfedcba", "qrstu"]))