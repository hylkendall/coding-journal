let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
];

function sanitizeLog(entry, disallowedCharacters) {
    let newstr = "";
    // for (let n = 0; n < entry.length; n++) {
    //     if (disallowedCharacters.includes(entry[n])) {
    //         newstr += "#";
    //     } else {
    //         newstr += entry[n];
    //     }
    // }
    for (const char of entry) {
        if (disallowedCharacters.includes(char)) {
            newstr += "#";
        } else {
            newstr += char;
        }
    }
    return newstr;
}

function cleanLogs(logs, disallowedCharacters) {
    let X = 0;
    let Y = 0;
    let Z = 0;
    for (const str of logs) {
        if (str.includes("$")) {
            return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
        } else if (str[0] === "/") {
            Z++;
        } else {
            sanitizeLog(str ,disallowedCharacters);
            Y++;
        }
    }
    X = Y + Z;
    return `Total Entry Count: ${X}. Sanitized Entry Count: ${Y}. Informational Entry Count: ${Z}. Finished sanitizing logs.`;
}








console.log(sanitizeLog("DEBUG: Server started on port 3000", ["e", "E", "o", "r"]));
// D#BUG: S##v## sta#t#d #n p##t 3000

console.log(cleanLogs(logs_1, ["a", "A", "c", "T"]));
// Total Entry Count: 3. Sanitized Entry Count: 3. Informational Entry Count: 0. Finished sanitizing logs.

console.log(cleanLogs(logs_2, ["a", "A", "c", "T"]));
// Sanitizing stopped. Failure Reason: Fatal character occurred.

console.log(cleanLogs(logs_3, ["a", "A", "c", "T"]));
// Total Entry Count: 5. Sanitized Entry Count: 3. Informational Entry Count: 2. Finished sanitizing logs.