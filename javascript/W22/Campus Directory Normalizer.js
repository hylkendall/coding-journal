// Campus Directory Normalizer:做到 Step 21 时的代码(注释版,W22D5 12/18)
// 直接粘进浏览器控制台或 Node 就能跑。
//
// 目标：把三层嵌套的 rawData(系 → 课程 → 老师)拆成 4 张平的查找表:
//   ① departmentsById    系 id     → 系      (外层循环写，Step 18、21)
//   ② programsById       课程 id   → 课程    (中层循环写，Step 20)
//   ③ instructorsById    老师 id   → 老师    (内层循环写，Step 23,下周)
//   ④ instructorsByEmail email     → 老师 id (内层循环写，Step 24,下周)
// rawData 本身从头到尾没被改过，只是往旁边 4 张新表里抄。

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
          { id: "INS002", name: "Kenji", officeHours: null },
        ],
      },
      {
        id: "CSE102",
        name: "Data Structures",
        room: null,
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
        instructors: [{ id: "INS004", name: "Sofia", email: "sofia@example.com" }],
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

// ---------- 旧办法(Steps 2–9,Step 10 会整个删掉) ----------
// 每查一个人，都要从第一个系、第一门课、第一个老师开始一个个比。
function getInstructorByEmailOld(email) {
  for (const dept in rawData) {                 // for...in 拿到的是 key:"Computer Science"、"Business Administration"
    const programs = rawData[dept].programs;    // 用 key 取出这个系的课程数组
    for (const program of programs) {           // 每门课
      for (const instructor of program["instructors"]) { // 每个老师
        if (instructor.email === email) {
          return instructor.name;               // 找到就直接结束整个函数
        }
      }
    }
  }
  return null;
}
console.log(getInstructorByEmailOld("fatima@example.com")); // Fatima

// ---------- 新办法：建表(Steps 11–21) ----------
function normalizeDirectory(rawData) {
  // 准备:4 张空表(Step 12)
  const departmentsById = {};
  const programsById = {};
  const instructorsById = {};
  const instructorsByEmail = {};

  // 把 rawData 变成 [系名, 系数据] 小数组组成的数组(Step 13)
  // [["Computer Science", {Dept_code, programs}], ["Business Administration", {...}]]
  const departmentEntries = Object.entries(rawData);

  // 对每个系(Step 14)
  for (let i = 0; i < departmentEntries.length; i++) {
    // 按位置拆开：第 0 个给 departmentName,第 1 个给 departmentData(Step 15,const 不能省)
    const [departmentName, departmentData] = departmentEntries[i];

    // 系 id:有 Dept_code 用它，没有就用 "dept-1"、"dept-2"…… 兜底(Step 16、17)
    const departmentId = departmentData.Dept_code || `dept-${i + 1}`;

    // ① 往系表里放一条，programIds 先空着，下面中层循环再往里推(Step 18)
    departmentsById[departmentId] = {
      id: departmentId,
      code: departmentData.Dept_code,
      name: departmentName,
      programIds: [],
    };

    // 对这个系的每门课(Step 19)
    for (let j = 0; j < departmentData.programs.length; j++) {
      const program = departmentData.programs[j];

      // ② 往课程表里放一条：原来的属性全抄(...program),再加 departmentId(Step 20)
      programsById[program.id] = {
        ...program,
        departmentId: departmentId, // Step 25 会教简写，只写 departmentId 也行
      };

      // 让系也知道自己有哪些课：课程 id 推进这个系的 programIds(Step 21)
      // 双向：课程靠 departmentId 找系，系靠 programIds 找课程
      departmentsById[departmentId].programIds.push(program.id);

      // 下周 Step 22–24:这里再套一层"对这门课的每个老师",往 ③、④ 里写
    }

    // 中层循环结束后，看看这个系建好的样子(Step 21 要求的 log)
    console.log(departmentsById[departmentId]);
  }
  // 下周 Step 25:return 4 张表
}

normalizeDirectory(rawData);
// 打印(控制台里每个对象可能分几行显示):
// { id: 'CSE', code: 'CSE', name: 'Computer Science', programIds: [ 'CSE101', 'CSE102', 'CSE103' ] }
// { id: 'BBA', code: 'BBA', name: 'Business Administration', programIds: [ 'BBA101', 'BBA102', 'BBA103' ] }

// ---------- 逐圈追踪：每一圈往哪张表写了什么 ----------
// 圈              当前              ① departmentsById                 ② programsById
// i=0             Computer Science  新增 CSE,programIds: []          -
//   j=0           CSE101            CSE.programIds → [CSE101]          新增 CSE101(+ departmentId "CSE")
//   j=1           CSE102            CSE.programIds → [CSE101, CSE102]  新增 CSE102
//   j=2           CSE103            CSE.programIds → [.., CSE103]      新增 CSE103
//   中层结束      log CSE 那条
// i=1             Business Admin.   新增 BBA,programIds: []          -
//   j=0..2        BBA101..BBA103    BBA.programIds 一个个推进去        新增 BBA101、BBA102、BBA103
//   中层结束      log BBA 那条
// 外层结束：① 有 2 条，② 有 6 条。③、④ 还是空的(下周 Step 22–24 填)。
