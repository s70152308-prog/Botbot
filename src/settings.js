// Настройки пиццерии: меняй смело!

export const SHOP = {
  name: 'Пицца Памир',
  info: 'Доставка и самовывоз',
  currency: 'сом.',
  delivery: 10, // цена доставки
  freeFrom: 150, // от этой суммы доставка бесплатная
}

// Размеры пиццы. plus: сколько добавить к цене, scale: размер картинки
export const SIZES = [
  { id: 's', name: '25 см', plus: 0, scale: 0.74 },
  { id: 'm', name: '30 см', plus: 15, scale: 0.87 },
  { id: 'l', name: '35 см', plus: 30, scale: 1 },
]

// Добавки. id совпадает с рисунком в components/Pizza.jsx
export const EXTRAS = [
  { id: 'mushroom', name: 'Грибы', price: 6 },
  { id: 'olive', name: 'Маслины', price: 5 },
  { id: 'pepper', name: 'Перец', price: 5 },
  { id: 'tomato', name: 'Помидоры', price: 5 },
  { id: 'chicken', name: 'Курица', price: 9 },
]

// Пиццы. toppings: что нарисовать сверху
export const PIZZAS = [
  { id: 'margarita', name: 'Маргарита', info: 'Томатный соус, моцарелла, помидоры, базилик', price: 45, toppings: ['tomato', 'basil'] },
  { id: 'pepperoni', name: 'Пепперони', info: 'Говяжья пепперони, моцарелла, томатный соус', price: 55, toppings: ['pepperoni'] },
  { id: 'chicken', name: 'Курица с грибами', info: 'Курица, шампиньоны, моцарелла, зелень', price: 58, toppings: ['chicken', 'mushroom', 'basil'] },
  { id: 'pamir', name: 'Памирская', info: 'Говядина, перец, помидоры, маслины', price: 65, toppings: ['pepperoni', 'pepper', 'tomato', 'olive'] },
  { id: 'veggie', name: 'Овощная', info: 'Перец, грибы, помидоры, маслины, базилик', price: 48, toppings: ['pepper', 'mushroom', 'tomato', 'olive', 'basil'] },
]

// Остальное меню
export const OTHER = [
  { id: 'fries', icon: '🍟', name: 'Картофель фри', info: '150 г', price: 15 },
  { id: 'salad', icon: '🥗', name: 'Овощной салат', info: '200 г', price: 18 },
  { id: 'cola', icon: '🥤', name: 'Кола', info: '0,5 л', price: 8 },
  { id: 'tea', icon: '🍵', name: 'Зелёный чай', info: 'Чайник', price: 6 },
]
