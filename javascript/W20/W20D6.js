const log = [
  { day: "Mon", topic: "JS", minutes: 60, done: true },
  { day: "Tue", topic: "CSS", minutes: 30, done: true },
  { day: "Wed", topic: "JS", minutes: 90, done: false },
  { day: "Thu", topic: "Anki", minutes: 30, done: true },
  { day: "Fri", topic: "JS", minutes: 30, done: true },
  { day: "Sat", topic: "HTML", minutes: 60, done: true }
];

// 1. 只把 done 为 true 的 minutes 加起来
function getTotalMinutes(list) {
    let result = 0;
    for (const session of list) {
        if (session.done) {
            result += session.minutes;
        }
    }
    return result;
}

// 2. 找出 minutes 最多的那一次，返回 "Wed (90 min)" 这种格式
//    list 是空数组就返回 "No sessions"
function findLongest(list) {
    if (list.length === 0) {
        return "No sessions";
    }
    let longest = list[0];
    for (const session of list) {
        if (session.minutes > longest.minutes) {
            longest = session;
        }
    }
    return `${longest.day} (${longest.minutes} min)`;
}

// 3. 返回第一个 done 为 false 的 day
//    全都完成了就返回 "None missed"
function firstMissed(list) {
    for (const session of list) {
        if (!session.done) {
            return session.day;
        }
    }
    return "None missed";
}

// 4. 按 topic 累计 minutes（不管 done），返回一个对象
//    例如 { JS: 180, CSS: 30, Anki: 30 }
function minutesByTopic(list) {
    const totals = {};
    for (const session of list) {
        if (!Object.hasOwn(totals, session.topic)) {
            totals[session.topic] = session.minutes;
        } else{
            totals[session.topic] += session.minutes;
        }
    }
    return totals;
}

// 5. 遍历 totals 对象，每个 topic 打印一行：
//    名称、每 30 分钟一个 #（用循环拼出来）、总分钟数
//    例如 "JS: ###### 180"。这个函数只打印，不用 return
function printReport(totals) {
    for (const name in totals) {
        let x = "";
        for (let i = 0; i < totals[name] / 30; i++) {
            x += "#";
        }
        console.log(`${name}: ${x} ${totals[name]}`);
    }
}

console.log(getTotalMinutes(log));
console.log(getTotalMinutes([]));
console.log(findLongest(log));
console.log(findLongest([]));
console.log(firstMissed(log));
console.log(firstMissed([log[0], log[1]]));
console.log(minutesByTopic(log));
printReport({ JS: 180, CSS: 30, Anki: 30 });