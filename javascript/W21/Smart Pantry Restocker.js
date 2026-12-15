const pantry = [
  { sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge" },
  { sku: "D43", name: "Pineapples", qty: 2, expires: "2020-01-01", zone: "general" }
];

const rawData = [
  "A10|Tomatoes|5|2027-01-01",
  "B21|Bananas|10|2027-01-01",
  "C32|Eggs|3|2027-01-01|fridge",
  "C32|Eggs|3|2027-01-01",
  "D43|Pineapples|0|2027-01-01",
  "E54|Peppers|-1|2027-01-01|fridge"
];

function parseLine(line) {
  // 1. 拆开
  const parts = line.split("|");
  const result = [];
  for (let i = 0; i < parts.length; i++) {
    result.push(parts[i].trim());
  }
  // 2. 五段分别取出来(qty 转数字,zone 没有就 "general")
  // 3. return { sku, name, qty, expires, zone }
  return {
    sku: result[0],
    name: result[1],
    qty: Number(result[2]),
    expires: result[3],
    zone: result[4] ||"general"
  };
}

// console.log(parseLine("B21|Bananas|10|2027-01-01"));
// console.log(parseLine("C32|Eggs|3|2027-01-01|fridge"));

function parseShipment(rawData) {
  const result = [];
  const seen = [];
  // 循环每一条字符串:
  for (let i = 0; i < rawData.length; i++) {
    if (seen.includes(parseLine(rawData[i]).sku)) {
      continue;
    }
    seen.push(parseLine(rawData[i]).sku);
    result.push(parseLine(rawData[i]));
  }
  //   1. 用 parseLine 把它变成对象
  //   2. 这个对象的 sku 已经在 seen 里 → 跳过
  //   3. 否则:sku 记进 seen,对象放进 result
  return result;
}

// console.log(parseShipment(rawData));



function planRestock(pantry, shipment) {
  const pantrySkus = [];
  for (let i = 0; i < pantry.length; i++) {
    pantrySkus.push(pantry[i].sku);
  }
  const result = [];
  for (let i = 0; i < shipment.length; i++) {
    if (shipment[i].qty <= 0) {
      result.push({type: "discard", item: shipment[i]});
    } else if (pantrySkus.includes(shipment[i].sku)) {
      result.push({type: "restock", item: shipment[i]});
    } else {
      result.push({type: "donate", item: shipment[i]});
    }
  }
return result;
}

// console.log(planRestock(pantry, parseShipment(rawData)));

function groupByZone(actions) {
  const result = {};
  for (let i = 0; i < actions.length; i++){
    const zone = actions[i].item.zone
    if (!result[zone]) {
      result[zone] = [];     
    }
    result[zone].push(actions[i]);
  }
  return result;
}

function clonePantry(pantry) {
  const clone = [];
  for (let i = 0; i < pantry.length; i++) {
    clone.push({ sku: pantry[i].sku, name: pantry[i].name, qty: pantry[i].qty, expires: pantry[i].expires, zone: pantry[i].zone });
  }
  return clone;
}

const Shipment = parseShipment(rawData);
console.log(Shipment);

const clone = clonePantry(pantry);
console.log(clone);

const Restock = planRestock(clone, Shipment);
console.log(Restock);

const group = groupByZone(Restock);
console.log(group);
