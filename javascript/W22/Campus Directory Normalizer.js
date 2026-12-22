// Campus Directory Normalizer：52 步做完的完整代码(注释版，W23D2 12/22)
// 直接粘进浏览器控制台或 Node 就能跑。
//
// 全貌：
//   rawData(三层嵌套：系 → 课程 → 老师)
//      │  normalizeDirectory：三层循环走一遍，只做这一次
//      ▼
//   normalizedData(4 张平的表，用 id 当 key)
//      ├─ getInstructorByEmail    查 1 个人：没有循环，连着查 3 张表
//      ├─ listRoomsByBuilding     列一个系的教室：一层循环
//      └─ renderDirectorySummary  汇总报告：两个单层循环，前后并排
//
// 三个查询函数互不调用，都只读 normalizedData。

const rawData = {
  "Computer Science": {
    Dept_code: "CSE",
    programs: [
      {
        id: "CSE101",
        name: "Database Management System",
        room: "405",
        instructors: [
          { id: "INS001", name: "Alejandro", email: "alejandro@example.com", officeHours: "Sun-Tue 10AM-12PM" },
          { id: "INS002", name: "Kenji", officeHours: null }, // 没有 email，officeHours 是 null
        ],
      },
      {
        id: "CSE102",
        name: "Data Structures",
        room: null, // 没有教室
        instructors: [
          { id: "INS003", name: "Fatima", email: "fatima@example.com", officeHours: "Mon-Wed 10AM-2PM" },
        ],
      },
      {
        id: "CSE103",
        name: "Operating Systems",
        room: "401",
        instructors: [
          { id: "INS005", name: "Wei", email: "wei@example.com", officeHours: "Thu 1PM-3PM" },
        ],
      },
    ],
  },
  "Business Administration": {
    Dept_code: "BBA",
    programs: [
      {
        id: "BBA101",
        name: "Financial Accounting",
        room: "201",
        instructors: [{ id: "INS004", name: "Sofia", email: "sofia@example.com" }], // 根本没有 officeHours 这一项
      },
      {
        id: "BBA102",
        name: "Marketing Management",
        room: "204",
        instructors: [
          { id: "INS006", name: "Robin", email: "robin@example.com", officeHours: "Tue-Thu 9AM-11AM" },
        ],
      },
      {
        id: "BBA103",
        name: "Business Law",
        room: "203",
        instructors: [
          { id: "INS007", name: "Priya", email: "priya@example.com", officeHours: "Mon 2PM-4PM" },
        ],
      },
    ],
  },
};

// ==================== 建表(Steps 11–26) ====================
// 输入：rawData → 输出：装着 4 张表的一个对象
// 一行代码放哪一层，看它应该发生几次。
function normalizeDirectory(rawData) {
  // 准备：4 张空表
  const departmentsById = {};    // 系 id   → 系
  const programsById = {};       // 课程 id → 课程
  const instructorsById = {};    // 老师 id → 老师
  const instructorsByEmail = {}; // email   → 老师 id

  // [["Computer Science", {...}], ["Business Administration", {...}]]
  const departmentEntries = Object.entries(rawData);

  // 对每个系
  for (let i = 0; i < departmentEntries.length; i++) {
    // 手里有：departmentName = "Computer Science"，departmentData = { Dept_code, programs }
    const [departmentName, departmentData] = departmentEntries[i];
    const departmentId = departmentData.Dept_code || `dept-${i + 1}`; // 没有系代码就用 "dept-1" 这样的名字

    // 每个系一次：建这个系的记录，programIds 先空着
    departmentsById[departmentId] = {
      id: departmentId,
      code: departmentData.Dept_code,
      name: departmentName,
      programIds: [],
    };

    // 对这个系的每门课
    for (let j = 0; j < departmentData.programs.length; j++) {
      // 手里有：program = { id: "CSE101", name, room, instructors }
      const program = departmentData.programs[j];

      // 每门课一次：抄进课程表，再记下它属于哪个系
      programsById[program.id] = {
        ...program,
        departmentId,
      };

      // 每门课一次：系那边也记下这门课的 id
      departmentsById[departmentId].programIds.push(program.id);

      // 对这门课的每个老师
      for (let k = 0; k < program.instructors.length; k++) {
        // 手里有：instructor = { id: "INS001", name, email, officeHours }
        const instructor = program.instructors[k];

        // 每个老师一次：抄进老师表，再记下课程和系
        instructorsById[instructor.id] = {
          ...instructor,
          programId: program.id,
          departmentId,
        };

        // 有 email 才写。不挡的话，Kenji 会写出一个叫 "undefined" 的 key
        if (instructor.email) {
          instructorsByEmail[instructor.email] = instructor.id;
        }
      }
    }
  }

  // 最后：4 张表装进一个对象(属性简写)
  return {
    departmentsById,
    programsById,
    instructorsById,
    instructorsByEmail,
  };
}

const normalizedData = normalizeDirectory(rawData);

// ==================== ① 按 email 找老师(Steps 27–34) ====================
// 输入：email → 输出：{ name, officeHours, department }，查不到就是 "Instructor not found"
// 没有循环：每一行拿上一行查到的 id，去下一张表里查。
function getInstructorByEmail(email, normalizedData) {
  // email → 老师 id
  const instructorId = normalizedData.instructorsByEmail[email];

  // 守门：没查到就在这里结束。不挡的话，下面的 instructor 是 undefined，
  // 再读 instructor.departmentId 就会 TypeError
  if (!instructorId) {
    return "Instructor not found";
  }

  // 老师 id → 老师
  const instructor = normalizedData.instructorsById[instructorId];
  // 老师身上的 departmentId → 系
  const department = normalizedData.departmentsById[instructor.departmentId];

  // ??：左边是 null 或 undefined 才用右边
  return {
    name: instructor.name ?? "Unknown Instructor",
    officeHours: instructor.officeHours ?? "Not Available",
    department: department.name ?? "Unknown Department",
  };
}

// 追踪 "sofia@example.com"：
//   instructorId = "INS004"
//   instructor   = { id: "INS004", name: "Sofia", email, programId: "BBA101", departmentId: "BBA" }
//   department   = { id: "BBA", code: "BBA", name: "Business Administration", programIds }
//   officeHours  = undefined → 用 "Not Available"
console.log(getInstructorByEmail("sofia@example.com", normalizedData));
// { name: 'Sofia', officeHours: 'Not Available', department: 'Business Administration' }
console.log(getInstructorByEmail("not_found@example.com", normalizedData));
// Instructor not found

// ==================== ② 列出一个系的教室(Steps 35–42) ====================
// 输入：系代码 → 输出：排好序的教室数组
function listRoomsByBuilding(buildingCode, normalizedData) {
  // 准备：对象不能直接用下标循环，先用 Object.values 变成数组
  const programValues = Object.values(normalizedData.programsById);
  const rooms = [];

  // 对每门课
  for (let i = 0; i < programValues.length; i++) {
    // 手里有：program = { id: "CSE101", room: "405", departmentId: "CSE", ... }
    const program = programValues[i];
    const department = normalizedData.departmentsById[program.departmentId];

    // 两个条件都成立才 push：是这个系的，并且有教室
    if (department.code === buildingCode && program.room != null) {
      rooms.push(program.room);
    }
  }

  // 最后：每次调用只排一次、只 return 一次，所以在循环外面
  rooms.sort(); // 直接改原数组；默认按字符串比
  return rooms;
}

// 追踪 "CSE"：
//   圈    课程     系    room    rooms
//   i=0   CSE101   CSE   "405"   ["405"]
//   i=1   CSE102   CSE   null    ["405"]          没教室，跳过
//   i=2   CSE103   CSE   "401"   ["405", "401"]
//   i=3   BBA101   BBA   "201"   ["405", "401"]   不是这个系，跳过
//   i=4   BBA102   BBA   "204"   ["405", "401"]   跳过
//   i=5   BBA103   BBA   "203"   ["405", "401"]   跳过
//   sort 以后                    ["401", "405"]
console.log(listRoomsByBuilding("CSE", normalizedData)); // [ '401', '405' ]
console.log(listRoomsByBuilding("BBA", normalizedData)); // [ '201', '203', '204' ]

// ==================== ③ 汇总报告(Steps 43–52) ====================
// 输入：4 张表 → 输出：一段多行文字
function renderDirectorySummary(normalizedData) {
  // 只想知道有几条：数 key 就够了
  const departments = Object.keys(normalizedData.departmentsById).length;
  const programs = Object.keys(normalizedData.programsById).length;
  const instructors = Object.keys(normalizedData.instructorsById).length;

  // 第一个循环：数没有 officeHours 的老师。要看内容，所以用 values
  const instructorValues = Object.values(normalizedData.instructorsById);
  let missingOfficeHours = 0;

  for (let i = 0; i < instructorValues.length; i++) {
    // == null 同时抓住 null(Kenji)和 undefined(Sofia)
    if (instructorValues[i].officeHours == null) {
      missingOfficeHours++;
    }
  }

  // 第二个循环：数没有教室的课。和上一个循环并排，互不影响
  const programValues = Object.values(normalizedData.programsById);
  let programsWithoutRooms = 0;

  for (let i = 0; i < programValues.length; i++) {
    if (programValues[i].room == null) {
      programsWithoutRooms++;
    }
  }

  return `
Campus Directory Summary
------------------------
Departments: ${departments}
Programs: ${programs}
Instructors: ${instructors}
Missing Office Hours: ${missingOfficeHours}
Programs Without Rooms: ${programsWithoutRooms}
`;
}

console.log(renderDirectorySummary(normalizedData));
// Departments: 2
// Programs: 6
// Instructors: 7
// Missing Office Hours: 2      (Kenji、Sofia)
// Programs Without Rooms: 1    (CSE102)
