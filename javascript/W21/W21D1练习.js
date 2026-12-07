const crew = [
  { name: "Ada", role: "pilot", hours: 120 },
  { name: "Bo", role: "medic", hours: 80 },
  { name: "Cy", role: "pilot", hours: 200 },
  { name: "Dee", role: "engineer", hours: 50 }
];

// 返回一个数组，里面是所有人的名字
function getNames(list) {
  const result = [];
  for (const member of list) {
    result.push(member.name);
  }
  return result;
}

console.log(getNames(crew)); // ["Ada", "Bo", "Cy", "Dee"]
console.log(getNames([]));   // []


// 返回 { Ada: "pilot", Bo: "medic", Cy: "pilot", Dee: "engineer" }
function buildRoleLookup(list) {
  const result = {};
  for (let i = 0 ; i < list.length ; i++) {
    result[list[i].name] = list[i].role;
  }
  return result;
}

const lookup = buildRoleLookup(crew);
console.log(lookup);
console.log(lookup["Cy"]); // "pilot"



// 返回 { pilot: 2, medic: 1, engineer: 1 }
function countByRole(list) {
  const counts = {};
  for (const member of list) {
    if (!Object.hasOwn(counts, member.role)) {
      counts[member.role] = 1;
    } else {
      counts[member.role] += 1;
    }
  }
  return counts;
}

console.log(countByRole(crew));
console.log(countByRole([])); // {}