function repeatStringNumTimes(str, num) {
    let n = 0;
    let result = "";
        while (n < num) {
            result = result + str;
            n++;
        }
        return result;
}

console.log(repeatStringNumTimes("abc", 2))