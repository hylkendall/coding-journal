const equipmentLedger = {
  "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
  "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
  "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
  "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};

function serializeLedger(ledger) {
    const result = JSON.stringify(ledger);
    return result;
}
function loadLedger(json) {
    const result = JSON.parse(json);
    return result;
}

function checkoutDevice(ledger, assetTag, borrower) {
    const newLedger = loadLedger(serializeLedger(ledger));
    if (!Object.hasOwn(newLedger, assetTag)) {
        return {
        ledger: newLedger,
        message: `Asset tag ${assetTag} was not found.`
        };
    }
    if (newLedger[assetTag].status === "CheckedOut") {
        return {
        ledger: newLedger,
        message: `Device ${assetTag} is already checked out.`    
        };
    }
    newLedger[assetTag].borrower.name = borrower.name;
    newLedger[assetTag].borrower.email = borrower.email;
    newLedger[assetTag].status = "CheckedOut";
    return {
        ledger: newLedger,
        message: `${assetTag} checked out to ${borrower.name}.`
    };
}

function checkinDevice(ledger, assetTag) {
    const newLedger = loadLedger(serializeLedger(ledger));
    if (!Object.hasOwn(newLedger, assetTag)) {
        return {
        ledger: newLedger,
        message: `Asset tag ${assetTag} was not found.`
        };
    }
    newLedger[assetTag].borrower.name = "";
    newLedger[assetTag].borrower.email = "";
    newLedger[assetTag].dueDate = "";
    newLedger[assetTag].status = "CheckedIn";
    return {
        ledger: newLedger,
        message: `${assetTag}.`
    };
}

function listOverdueDevices(ledger, today) {
    function toDateNumber(date) {
        return date.split("/")[2] * 10000 + date.split("/")[0] * 100 + Number(date.split("/")[1]);
    }
    const list = [];
    for (const x in ledger) {
        if (ledger[x].status === "CheckedOut" && toDateNumber(ledger[x].dueDate) < toDateNumber(today)) {
            list.push(ledger[x]);
        }        
    }
    for (let i = 0 ; i < list.length - 1 ; i++) {
        for (let j = 0 ; j <list.length -i - 1 ; j++) {
            if (toDateNumber(list[j].dueDate) >  toDateNumber(list[j + 1].dueDate)) {
                const temp = list [j];
                list[j] = list[j + 1];
                list[j + 1] = temp;
            }
        }
    }
    return list;
}   

console.log(equipmentLedger[1].dueDate.split("/")[2]*10000+equipmentLedger[1].dueDate.split("/")[0]*100+equipmentLedger[1].dueDate.split("/")[1]*1);


const r1 = checkoutDevice(equipmentLedger, "2", { name: "Alice", email: "alice@acme.org" });
console.log(r1.message);                    // 带 2 和 Alice
console.log(r1.ledger["2"]);                // status: 'CheckedOut'，borrower 是 Alice
console.log(equipmentLedger["2"]);          // 原账本没变：status 还是 'CheckedIn'

const r2 = checkoutDevice(equipmentLedger, "99", { name: "Alice", email: "alice@acme.org" });
console.log(r2.message);                    // 带 99，说找不到

const r3 = checkoutDevice(equipmentLedger, "1", { name: "Bob", email: "bob@acme.org" });
console.log(r3.message);                    // 带 1，说已经借出
console.log(r3.ledger["1"].borrower.name);  // 还是 John Smith




const r4 = checkinDevice(equipmentLedger, "1");
console.log(r4.message);            // 带 1
console.log(r4.ledger["1"]);        // status: 'CheckedIn',name、email、dueDate 都是 ''
console.log(equipmentLedger["1"]);  // 原账本没变:还是 John Smith,'CheckedOut'

const r5 = checkinDevice(equipmentLedger, "99");
console.log(r5.message);            // 带 99,说找不到



const o1 = listOverdueDevices(equipmentLedger, "12/01/2025");
console.log(o1.length, o1[0].borrower.name, o1[1].borrower.name);
// 2 Jane Doe John Smith   两台都过期,10/31 排在 11/30 前面

const o2 = listOverdueDevices(equipmentLedger, "11/15/2025");
console.log(o2.length, o2[0].borrower.name);
// 1 Jane Doe   11/30 还没到期,只剩 3 号

const noPad = {
  "1": { type: "Laptop", status: "CheckedOut", borrower: { name: "Alice", email: "a@test.com" }, dueDate: "10/1/2025" },
  "2": { type: "PC", status: "CheckedOut", borrower: { name: "Bob", email: "b@test.com" }, dueDate: "9/5/2025" }
};
const o3 = listOverdueDevices(noPad, "12/01/2025");
console.log(o3.length, o3[0].borrower.name, o3[1].borrower.name);
// 2 Bob Alice   没补 0 的日期也要排对:9/5 在 10/1 前面