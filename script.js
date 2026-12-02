//  JavaScript #23 · Домашнее задание · ТЗ: каталог с сервера
// ── ШАГ 1 · В ТЕКСТ ────────────────────────────────────────────
// Что: JSON.stringify({ id: 1, inStock: true }).
// Как: console.log(JSON.___({ id: 1, inStock: true }));
// Проверка: {"id":1,"inStock":true}
console.log(JSON.stringify({ id: 1, inStock: true}))
// ── ШАГ 2 · ИЗ ТЕКСТА ──────────────────────────────────────────
// Что: длина массива из строки "[1, 2, 3]".
// Как: const nums = JSON.___("[1, 2, 3]");
//      console.log(nums.___);
// Проверка: 3
const nums = JSON.parse("[1, 2, 3]")
console.log(nums.length)

// ВАЖНО: функцию getJSON пишем снаружи, а шаги 3–10 — ВНУТРИ
//   async function main() { … }   и вызов main() в конце файла.
// ── ШАГ 3 · ПОМОЩНИК getJSON ───────────────────────────────────
// Что: async function getJSON(url): fetch, если !res.ok —
//      throw new Error("HTTP " + res.status), иначе вернуть res.json().
//      В main: products = await getJSON("products.json"), вывести длину.
// Проверка: 5
// ── ШАГ 4 · В НАЛИЧИИ ──────────────────────────────────────────
// Проверка: 4
// ── ШАГ 5 · ДЕШЕВЛЕ 500 ────────────────────────────────────────
// Что: названия дешевле 500 через ", ".
// Проверка: Блокнот, Uno, Ручка
// ── ШАГ 6 · СТОИМОСТЬ НАЛИЧИЯ ──────────────────────────────────
// Что: сумма цен товаров в наличии (filter → reduce).
// Проверка: 1640
// ── ШАГ 7 · ТОВАР №3 ───────────────────────────────────────────
// Что: find по id 3. Вывести «название — нет в наличии»,
//      если inStock false, иначе «название — в наличии».
// Проверка: Шахматы — нет в наличии
// ── ШАГ 8 · ОТЧЁТ ПО КАТЕГОРИЯМ ────────────────────────────────
// Что: Promise.all — products.json и categories.json одновременно,
//      распаковать [items, categories]. Для каждой категории
//      «категория: сколько товаров», через ", ".
// Проверка: книги: 1, игры: 2, канцтовары: 2
// ── ШАГ 9 · ОТЗЫВЫ (ошибка) ────────────────────────────────────
// Что: try — getJSON("reviews.json") (такого файла нет);
//      catch — «Ошибка загрузки: текст».
// Проверка: Ошибка загрузки: HTTP 404
// ── ШАГ 10 · ФИНАЛ ─────────────────────────────────────────────
// Что: к try/catch из шага 9 добавить finally — «Загрузка завершена».
// Проверка: Загрузка завершена
// — ШАГ 8 · ОТЧЁТ ПО КАТЕГОРИЯМ
async function getJSON() {
  const res = await fetch("products.json")
  if(!res.ok){
    throw new Error("HTTP " + res.status)
  }
  return res.json()
}
async function main() {
  try {
    const products = await getJSON("products.json")
    console.log(products.length)
    const inStockProducts = products.filter((item) => item.inStock)
    console.log(inStockProducts.length)
    const cheapTitles = products
  .filter((item) => item.price < 500)
  .map((item) => item.title)
  .join(", ");

    console.log(cheapTitles);
    const totalInStockPrice = products
    .filter((item) => item.inStock)
    .reduce((sum, item) => sum + item.price, 0);

console.log(totalInStockPrice);
const product3 = products.find((item) => item.id === 3);
console.log(
  product3.inStock
    ? `${product3.title} - в наличии`
    : `${product3.title} - нет в наличии`
); const [items, categories] = await Promise.all([
    getJSON("products.json"),
    getJSON("categories.json"),
]);
    const report = categories
    .map((n) => `${n}: ${items.filter((item) => item.category === n).length}`)
    .join(", ");

// console.log(categories);
console.log(report)
try {
  await getJSON("reviews.json");
} catch (error) {
  console.log("Ошибка загрузки: " + error.message);
}
try {
  await getJSON("reviews.json");
} catch (error) {
  console.log("Ошибка загрузки: " + error.message);
} finally {
  console.log("Загрузка завершена");
}
    }  catch(error) {
        console.log("Ошибка:" + error.message)
    }
}
main()
