let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];

function lookUpProfile(name, prop) {
    for (let n = 0; n < contacts.length; n++) {
        if (name === contacts[n].firstName) {
            if (Object.hasOwn(contacts[n], prop)) {
                return contacts[n][prop];
            }
            return "No such property";
        }
    }
    return "No such contact";
}

console.log(lookUpProfile("Kristian", "lastName")); // "Vos"
console.log(lookUpProfile("Sherlock", "likes"));    // ["Intriguing Cases", "Violin"]
console.log(lookUpProfile("Bob", "number"));        // "No such contact"
console.log(lookUpProfile("Bob", "potato"));        // "No such contact"
console.log(lookUpProfile("Akira", "address"));     // "No such property"