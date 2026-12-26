const shops = [
  { name: "North", sales: [12, 15, 9, 20, 18, 7] },
  { name: "River", sales: [30, 5, 8, 11, 6, 14] },
  { name: "Hill", sales: [10, 3, 8, 25, 22, 16] },
];

function sumOf(numbers) {
    let result = 0;
    for (let i = 0; i < numbers.length; i++) {
        result += numbers[i];
    }
    return result;
}

console.log(sumOf([9, 20, 18])); // 47

function shopSales(shop, days) {
    const sums = [];
    let max = 0;
    let start = 0;
    let sum = [];
    for (let i = 0; i <= shop.sales.length - days; i++) {
        sums.push(shop.sales.slice(i, i + days)); 
    }  
    for (let j = 0; j < sums.length; j++) {
            sum.push(sumOf(sums[j]));
        }
    for (let i = 0; i < sum.length; i++) {
        if (sum[i] > max) {
            max = sum[i];
            start = i;
        }
    }
    return {
        start: start,
        total: max
    }
}



function buildReport(shops, days) {
    const result = {};
    for (const shop of shops) {
        shopSales(shop, days);
        result[shop.name] = shopSales(shop, days);
    }
    return result;
}




console.log(buildReport(shops, 3));
// {
//   North: { start: 2, total: 47 },
//   River: { start: 0, total: 43 },
//   Hill: { start: 3, total: 63 },
// }

