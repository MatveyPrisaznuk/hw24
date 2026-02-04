
export const foods = [
  {
    name: "Борщ український",
    category: "Перші страви",
    calories: 250,
    ingredients: ["буряк", "капуста", "картопля", "морква", "м'ясо", "сметана"],
    price: 120,
  },
  {
    name: "Вареники з картоплею",
    category: "Основні страви",
    calories: 300,
    ingredients: ["борошно", "картопля", "цибуля", "масло"],
    price: 90,
  },
  {
    name: "Салат Цезар",
    category: "Салати",
    calories: 220,
    ingredients: ["курка", "салат", "сир пармезан", "сухарики", "соус Цезар"],
    price: 150,
  },
  {
    name: "Піцца Маргарита",
    category: "Піцца",
    calories: 280,
    ingredients: ["тісто", "помідори", "моцарела", "базилік"],
    price: 180,
  },
  {
    name: "Каша вівсяна з фруктами",
    category: "Сніданок",
    calories: 190,
    ingredients: ["вівсянка", "молоко", "банан", "яблуко", "мед"],
    price: 85,
  },
  {
    name: "Шашлик зі свинини",
    category: "М’ясні страви",
    calories: 400,
    ingredients: ["свинина", "цибуля", "спеції", "соус"],
    price: 200,
  },
  {
    name: "Морозиво пломбір",
    category: "Десерт",
    calories: 180,
    ingredients: ["молоко", "цукор", "вершки", "ваніль"],
    price: 60,
  },
  {
    name: "Смузі з ягід",
    category: "Напої",
    calories: 130,
    ingredients: ["полуниця", "чорниця", "йогурт", "мед"],
    price: 75,
  },
  {
    name: "Олів’є",
    category: "Салати",
    calories: 260,
    ingredients: [
      "картопля",
      "морква",
      "ковбаса",
      "яйця",
      "горошок",
      "майонез",
    ],
    price: 110,
  },
  {
    name: "Кава латте",
    category: "Напої",
    calories: 120,
    ingredients: ["еспресо", "молоко", "цукор"],
    price: 65,
  },
];

export const createItemsMarkup = (array) => {
  return array.map(({ name, category, price }) => {
   return `<li>
  <h2>Назва: ${name}</h2>
  <p>Категорія: ${category}</p>
  <span>Ціна: ${price}</span>
  </li>`;
  });
};

export const createElementList = (array) => {
  return array.map(({ name, category, calories, price }) => {
    return `<li>
    <h2>Назва: ${name}</h2>
    <p>Категорія: ${category}</p>
    <span>Ціна: ${price}</span>
    <span>Калорії: ${calories}</span>
    </li>`;
  }).join("");
};