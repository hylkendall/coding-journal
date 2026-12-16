/*
 * Festival Crowd Flow Simulator 整体思路
 *
 * 场景:音乐节 4 个门。模拟分好几"轮"(tick),queue 有 4 个数就是 4 轮。
 *       每一轮,每个门新来一批人;门最多放进 capacity 个,
 *       放不完的人赶去"下一个门"这一轮排队。最后统计每个门一共放进多少人。
 *
 * 数据形状:一个门 = { id: "North", capacity: 5, queue: [3, 6, 2, 4] }
 *   - capacity:这个门每轮最多放几人
 *   - queue[i]:第 i 轮到了几人
 *
 * 5 个函数,从小到大(大的调用小的):
 *
 *   simulateFestival(gates, timeBlock)      总调度:整场
 *   ├─ initializeThroughput(gates)          开场:做账本 { North: 0, ... }
 *   ├─ while 每一轮:
 *   │    └─ for 每个门: handleGateAtTick    值班主管:一个门、一轮
 *   │          ├─ processGateFlow           检票:放人,返回 { processed, overflow }
 *   │          ├─ 账本[门的 id] += processed
 *   │          └─ overflow > 0 ? rerouteOverflow   把剩的人加到下一个门的 queue
 *   └─ printSummary(summary)                收场:for...in 打印账本
 *
 * 三种"函数的活":
 *   - 返回新东西:initializeThroughput(返回账本)、processGateFlow(返回结果对象)
 *   - 改别人的东西,不 return:handleGateAtTick(改账本)、rerouteOverflow(改下一个门的 queue)
 *   - 只打印:printSummary
 */
 
const morningGates = [
  { id: "North", capacity: 5, queue: [3, 6, 2, 4] },
  { id: "East", capacity: 3, queue: [2, 4, 3, 5] },
  { id: "South", capacity: 4, queue: [1, 2, 3, 1] },
  { id: "West", capacity: 2, queue: [4, 1, 2, 3] },
];
 
const nightGates = [
  { id: "North", capacity: 4, queue: [6, 2, 5, 1] },
  { id: "East", capacity: 2, queue: [3, 3, 4, 2] },
  { id: "South", capacity: 5, queue: [2, 1, 2, 3] },
  { id: "West", capacity: 3, queue: [5, 2, 1, 4] },
];
 
// ① 做账本:每个门的 id 当键,值都从 0 开始
// 输入 gates 数组 → 输出 { North: 0, East: 0, South: 0, West: 0 }
// 套路:用变量当键(和 groupByZone 一样),这里更简单,不用判断"有没有"
function initializeThroughput(gates) {
  const summary = {};                 // 准备:空账本
  for (const gate of gates) {         // 对每个门:
    summary[gate.id] = 0;             //   键是变量 gate.id,所以用方括号
  };
  return summary;                     // 最后:交出账本
}
 
// ② 一个门、一轮:放人
// 输入 (门, 第几轮) → 输出 { processed: 放进几人, overflow: 剩几人 }
// 例:North 第 1 轮(tickIndex 1)来 6 人,capacity 5 → { processed: 5, overflow: 1 }
function processGateFlow(gate, tickIndex) {
  let currentTickQueue = gate.queue[tickIndex];   // 这一轮在排队的人数(会一个个减少)
  let processed = 0;                              // 已放进的人数(会一个个增加)
  // 两个条件都要满足才继续放:还有人 && 门没满
  // 任何一个变假就停:人放完了(剩 0),或门满了(processed 到 capacity)
  while (currentTickQueue > 0 && processed < gate.capacity) {
    currentTickQueue--;    // 队伍少一人
    processed++;           // 放进多一人
  }
  // 循环结束后,队伍里还剩的就是放不下的人
  return {
    processed: processed,
    overflow: currentTickQueue
  };
}
 
// ③ 把剩下的人赶去"下一个门"同一轮排队
// 输入 (所有门, 当前门, 第几轮, 剩几人) → 不 return,直接改下一个门的 queue
function rerouteOverflow(gates, currentGate, tickIndex, overflowAmount) {
  const currentIndex = gates.indexOf(currentGate);            // 当前门在数组里的位置:0~3
  const nextGateIndex = (currentIndex + 1) % gates.length;    // 下一个位置;3 → 4 % 4 = 0,绕回 North
  gates[nextGateIndex].queue[tickIndex] += overflowAmount;    // 改的是原数组里那个门的 queue(故意改原件)
  console.log(
    overflowAmount + " attendees rerouted to " +
    gates[nextGateIndex].id
  );
}
 
// ④ 值班主管:一个门、一轮的全部事情
// 不 return 任何东西,它的活全是"打印 + 改东西"
function handleGateAtTick(gates, gate, tickIndex, throughputSummary) {
  console.log("\nProcessing " + gate.id + "...");
  console.log(
    gate.queue[tickIndex] + " attendees arriving."            // 注意:这里的人数已包含前一个门赶过来的人
  );
  const result = processGateFlow(gate, tickIndex);            // 调②,拿到 { processed, overflow }
  throughputSummary[gate.id] += result.processed;             // 记账:throughputSummary 就是外面那个账本本身,
                                                              // 在这里改,外面看得到(冷启动第 1 题的套路)
  if (result.overflow > 0) {                                  // 有剩的人才需要改道
    console.log(
      "Overflow of " + result.overflow +
      " attendees. Rerouting..."
    );
    rerouteOverflow(gates, gate, tickIndex, result.overflow); // 调③;参数按③定义时的顺序放
  }
}
 
// ⑤ 打印账本
// for...in 拿到的是键(门的 id),值要用 summary[键] 去取
function printSummary(summary) {
  console.log("\nThroughput Summary");
  for (const gateId in summary) {
    console.log(
      gateId + ": " + summary[gateId] +
      " attendees processed"
    );
  }
}
 
// ⑥ 总调度:整场模拟
function simulateFestival(gates, timeBlock) {
  console.log("\n" + timeBlock + " Simulation");
  const throughputSummary = initializeThroughput(gates);   // 准备:账本(这一场专用,所以早场、晚场各有一本)
  const maxTicks = gates[0].queue.length;                  // 一共几轮 = 第一个门 queue 的长度(4)
  let tickIndex = 0;                                       // 从第 0 轮开始
  while (tickIndex < maxTicks) {                           // 外层:每一轮
    console.log("\nTick " + (tickIndex + 1));             // 给人看的轮数从 1 开始,所以 +1
    for (const gate of gates) {                            // 内层:这一轮的每个门(gate 是这一行造出来的)
      handleGateAtTick(gates, gate, tickIndex, throughputSummary);
    }
    tickIndex++;                                           // 4 个门都处理完,才进下一轮 → 放在 for 外面
  }
  printSummary(throughputSummary);                         // 最后:打印账本
}
 
simulateFestival(morningGates, "Morning");
simulateFestival(nightGates, "Night");
 
/*
 * 早场逐轮追踪(Node 里跑过)
 *
 * 轮 | 门    | cap | 到达 | 放进 | 剩 → 去哪        | 账本 North/East/South/West
 * 1  | North | 5   | 3    | 3    | 0                | 3 / 0 / 0 / 0
 * 1  | East  | 3   | 2    | 2    | 0                | 3 / 2 / 0 / 0
 * 1  | South | 4   | 1    | 1    | 0                | 3 / 2 / 1 / 0
 * 1  | West  | 2   | 4    | 2    | 2 → North        | 3 / 2 / 1 / 2
 * 2  | North | 5   | 6    | 5    | 1 → East         | 8 / 2 / 1 / 2
 * 2  | East  | 3   | 4+1=5| 3    | 2 → South        | 8 / 5 / 1 / 2
 * 2  | South | 4   | 2+2=4| 4    | 0                | 8 / 5 / 5 / 2
 * 2  | West  | 2   | 1    | 1    | 0                | 8 / 5 / 5 / 3
 * 3  | 每个门都放得下                               | 10 / 8 / 8 / 5
 * 4  | North | 5   | 4    | 4    | 0                | 14 / 8 / 8 / 5
 * 4  | East  | 3   | 5    | 3    | 2 → South        | 14 / 11 / 8 / 5
 * 4  | South | 4   | 1+2=3| 3    | 0                | 14 / 11 / 11 / 5
 * 4  | West  | 2   | 3    | 2    | 1 → North        | 14 / 11 / 11 / 7
 *
 * 最后:North 14, East 11, South 11, West 7
 *
 * 值得注意的两点(不是你的 bug,是这个模拟的设计):
 * 1. West 是最后一个门,它的人绕回 North 时,North 这一轮已经处理过了,
 *    所以第 1 轮那 2 人、第 4 轮那 1 人被加到 North 的 queue 上,却再也没人处理。
 * 2. rerouteOverflow 改的是原数组,跑完后 morningGates 的 queue 已经变了:
 *    North [5,6,2,5]、East [2,5,3,5]、South [1,4,3,3]。再跑一次早场,结果就不一样了。
 *    (和 Pantry 的 clonePantry 对比:那次是"拿复印件干活",这次是"直接改原件")
 */
 