/*
 * Heritage Library Catalog 整体思路
 *
 * 1. 原始数据:rawCatalogCards 是一堆用 "|" 隔开的字符串,每条是一张手写借书卡。
 * 2. 解析:parseCard 把一条字符串拆开、去空格,变成一个对象
 *    { title, author, year, location };缺的字段填 "Unknown"。
 *    parseCatalog 对每一条调用 parseCard,得到对象数组 catalog。
 * 3. 后面所有功能都在 catalog 上做,套路都是"for 循环一本一本看":
 *    - findByAuthor  查找:符合条件的 push 进结果数组
 *    - groupByDecade 分组:没有这个组就先建空数组,再 push
 *    - renderEntry   排版:模板字符串拼成卡片
 *    - validateEntry 检查:先假设合格,发现问题就改成 false
 *    - exportToJSON / exportToCSV 导出:变成字符串
 * 4. 最后统计:总数、年代组数,用"打擂台"找最老和最新的年份。
 */

const rawCatalogCards = [
  "From a Buick 8 | King, Stephen | 2002 | Shelf K7",
  "The Shining | King, Stephen | 1977 | Shelf K1",
  "The Stand | King, Stephen | 1978 | Shelf K2",
  "It | King, Stephen | 1986 | Shelf K3",
  "Misery | King, Stephen | 1987 | Shelf K4",
  "Do Androids Dream of Electric Sheep? | Dick, Philip K. | 1968 | Shelf D5",
  "I, Robot | Asimov, Isaac | 1950 | Shelf A8",
  "Foundation | Asimov, Isaac | 1951 | Shelf A9",
  "Dune | Herbert, Frank | 1965 | Shelf H3",
  "Neuromancer | Gibson, William | 1984 | Shelf G8",
  "Snow Crash | Stephenson, Neal | 1992 | Shelf S6",
  "The Martian | Weir, Andy | 2011 | Shelf W5",
  "Ender's Game | Card, Orson Scott | 1985 | Shelf C2",
  "The Hitchhiker's Guide to the Galaxy | Adams, Douglas | 1979 | Shelf A1",
  "Ready Player One | Cline, Ernest | 2011 | Shelf C7",
  "The Dark Tower: The Gunslinger | King, Stephen | 1982 | Shelf K5",
  // edge cases: missing data
  "Unknown Title |  | 1975 | Shelf X1",
  "Mysterious Manuscript | Unknown Author |  | Shelf Z9",
  "Ancient Scroll | Anonymous | 850 | ",
];


// 把一条字符串变成一个对象
function parseCard(rawString) {
  // "Dune | Herbert, Frank | 1965 | Shelf H3"
  // → ["Dune ", " Herbert, Frank ", " 1965 ", " Shelf H3"]
  const parts = rawString.split("|");

  // 每一段去掉两头的空格 → ["Dune", "Herbert, Frank", "1965", "Shelf H3"]
  const trimmedParts = [];
  for (let i = 0; i < parts.length; i++) {
    trimmedParts.push(parts[i].trim());
  }

  // 按位置取出四个字段
  const title = trimmedParts[0];
  const author = trimmedParts[1];
  const year = trimmedParts[2];
  const location = trimmedParts[3];

  return {
    // 空字符串 "" 是假值,|| 就取右边的 "Unknown"
    title: title || "Unknown",
    author: author || "Unknown",
    // 年份有值就转成数字("1965" → 1965),空的就填 "Unknown"
    year: year ? parseInt(year) : "Unknown",
    location: location || "Unknown"
  };
}

// 整个数组:每条字符串都过一遍 parseCard
function parseCatalog(rawCards) {
  const catalog = [];
  for (let i = 0; i < rawCards.length; i++) {
    catalog.push(parseCard(rawCards[i]));
  }
  return catalog;
}

// 从这里开始,catalog 是 19 个书对象组成的数组,后面全用它
const catalog = parseCatalog(rawCatalogCards);

// 按作者查找,不分大小写
function findByAuthor(catalog, author) {
  // 两边都转小写再比,"king" 也能找到 "King, Stephen"
  const searchTerm = author.toLowerCase();
  const results = [];
  for (let i = 0; i < catalog.length; i++) {
    // includes:只要作者名里"包含"搜索词就算找到,不用整个相等
    if (catalog[i].author.toLowerCase().includes(searchTerm)) {
      results.push(catalog[i]);
    }
  }
  return results;
}

// 按年代分组,结果像 { "1970s": [...], "1980s": [...], "Unknown": [...] }
function groupByDecade(catalog) {
  const grouped = {};
  for (let i = 0; i < catalog.length; i++) {
    const book = catalog[i];

    // 没有年份的书单独放进 "Unknown" 组
    if (book.year === "Unknown") {
      if (!grouped["Unknown"]) {
        grouped["Unknown"] = [];
      }
      grouped["Unknown"].push(book);
      // 这本处理完了,直接跳到下一本;
      // 不跳的话会往下走,算出 "NaNs" 组,同一本书进两个组
      continue;
    }

    // 算年代:1977 / 10 = 197.7 → 向下取整 197 → 乘 10 → 1970
    const decade = Math.floor(book.year / 10) * 10;
    // 键名先单独算好存进变量:"1970s"
    const decadeKey = `${decade}s`;

    // 分组套路:没有这个组就先建空数组,再 push
    // 键在变量里,所以用方括号 grouped[decadeKey],不能用点号
    if (!grouped[decadeKey]) {
      grouped[decadeKey] = [];
    }
    grouped[decadeKey].push(book);
  }
  return grouped;
}

const byDecade = groupByDecade(catalog);

// 把一本书排成一张文字卡片
function renderEntry(entry) {
  // 每个字段都兜底:没有值就显示 "Unknown"
  const title = entry.title || "Unknown";
  const author = entry.author || "Unknown";
  const year = entry.year || "Unknown";
  const location = entry.location || "Unknown";
  // 反引号里可以直接换行,换行会原样保留
  // "-".repeat(25):把 "-" 重复 25 次,做上下两条分隔线
  return `${"-".repeat(25)}
Title: ${title}
Author: ${author}
Year: ${year}
Location: ${location}
${"-".repeat(25)}`;
}

console.log(renderEntry(catalog[0]));

// 检查一本书的四个字段是否都填好了
function validateEntry(entry) {
  // 先假设合格,任何一个字段有问题就改成 false
  let isValid = true;
  // 三种情况都算不合格:没有这个键("title" in entry 为 false)、值是空的、值是 "Unknown"
  if (!("title" in entry) || !entry.title || entry.title === "Unknown") {
    isValid = false;
  }
  if (!("author" in entry) || !entry.author || entry.author === "Unknown") {
    isValid = false;
  }
  if (!("year" in entry) || !entry.year || entry.year === "Unknown") {
    isValid = false;
  }
  if (!("location" in entry) || !entry.location || entry.location === "Unknown") {
    isValid = false;
  }
  // 四个都查完再返回,不是查到一个就返回
  return isValid;
}

// 导出成 JSON 字符串
function exportToJSON(catalog) {
  // null:不过滤任何字段;2:缩进两格,一行一个属性,方便人看
  return JSON.stringify(catalog, null, 2);
}

// 导出成 CSV(逗号分列的表格)
function exportToCSV(catalog) {
  const header = "Title,Author,Year,Location";
  const rows = [];
  for (let i = 0; i < catalog.length; i++) {
    const entry = catalog[i];
    // 字符串字段用双引号包住:"King, Stephen" 里的逗号才不会被当成分列
    // 双引号直接打在反引号里就行;year 是数字,不包
    rows.push(`"${entry.title}","${entry.author}",${entry.year},"${entry.location}"`);
  }
  // 从表头开始,每一行前面加一个换行 "\n" 接上去
  let csv = header;
  for (let i = 0; i < rows.length; i++) {
    csv = csv + "\n" + rows[i];
  }
  return csv;
}

console.log(exportToCSV(catalog));

// 统计:一共几本书、几个年代组
console.log(catalog.length);
// Object.keys(对象):把对象所有的键放进一个数组(还没正式教)
console.log(Object.keys(byDecade).length);

// 打擂台找最老和最新的年份
// 找最小从 Infinity 开始(任何年份都比它小,第一本一定能上台)
// 找最大从 0 开始(任何年份都比它大)
let oldestYear = Infinity;
let newestYear = 0;
for (let i = 0; i < catalog.length; i++) {
  // 跳过没有年份的书,"Unknown" 不能拿来比大小
  if (catalog[i].year !== "Unknown") {
    // 比擂主小,就换它上台
    if (catalog[i].year < oldestYear) {
      oldestYear = catalog[i].year;
    }
    // 比擂主大,就换它上台
    if (catalog[i].year > newestYear) {
      newestYear = catalog[i].year;
    }
  }
}
console.log(oldestYear); // 850
console.log(newestYear); // 2011