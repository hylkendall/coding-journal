const school = {
  "Class Sunflower": {
    code: "SUN",
    teacher: "Ms. Lin",
    students: [
      { id: "S01", name: "Ana", age: 10 },
      { id: "S02", name: "Ben", age: 11 },
    ],
  },
  "Class Maple": {
    code: "MAP",
    teacher: "Mr. Tan",
    students: [
      { id: "S03", name: "Cara", age: 10 },
      { id: "S04", name: "Dev", age: 12 },
      { id: "S05", name: "Eli", age: 11 },
    ],
  },
};

// classesById
// {
//   SUN: { id: "SUN", name: "Class Sunflower", teacher: "Ms. Lin", studentIds: ["S01", "S02"] },
//   MAP: { id: "MAP", name: "Class Maple", teacher: "Mr. Tan", studentIds: ["S03", "S04", "S05"] },
// }

// studentsById
// {
//   S01: { id: "S01", name: "Ana", age: 10, classId: "SUN" },
//   S02: { id: "S02", name: "Ben", age: 11, classId: "SUN" },
//   S03: { id: "S03", name: "Cara", age: 10, classId: "MAP" },
//   S04: { id: "S04", name: "Dev", age: 12, classId: "MAP" },
//   S05: { id: "S05", name: "Eli", age: 11, classId: "MAP" },
// }


function normalizeSchool(school) {
    const classesById = {};
    const studentsById = {};
    for (const classname in school) {
        classesById[school[classname].code] = {id:school[classname].code , name:classname, teacher:school[classname].teacher, studentIds: []};
        for (const student of school[classname].students) {
            // console.log(classname);
            // console.log(student);
            classesById[school[classname].code].studentIds.push(student.id);
            studentsById[student.id] = {id: student.id, name: student.name, age: student.age, classId: school[classname].code};
        }
    }
    return { classesById: classesById, studentsById: studentsById } ;
}
console.log(normalizeSchool(school));

const tables = normalizeSchool(school);
const student = tables.studentsById["S04"];
const cls = tables.classesById[student.classId];
console.log(`${student.name} | ${cls.name} | ${cls.teacher}`);