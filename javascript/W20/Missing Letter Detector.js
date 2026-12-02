function fearNotLetter(str) {
    const list = "abcdefghijklmnopqrstuvwxyz";

    // return list.indexOf(str[0])
    // return list.indexOf(str[str.length - 1])
    let strIndex = 0;
    for (let i = list.indexOf(str[0]); i <= list.indexOf(str[str.length - 1]); i++) {
        if (str[strIndex] !== list[i]) {
        // if (!str.includes(list[i])) {
            return list[i];
        }
        strIndex++;
    }
    return undefined;
}

console.log(fearNotLetter("stvwx"))
console.log(fearNotLetter("abcdefghijklmnopqrstuvwxyz"))