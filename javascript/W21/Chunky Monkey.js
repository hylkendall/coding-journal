function chunkArrayInGroups(arr, num) {
    const chunk = [];
    for (let i = 0 ; i < arr.length; i += num) {
        chunk.push(arr.slice(i, i + num));
    }
    return chunk;
}

console.log(chunkArrayInGroups(["a", "b", "c", "d"], 2));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6, 7, 8], 2));
