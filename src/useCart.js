import { useEffect, useState } from 'react'
import { SHOP } from './settings.js'

export const money = (sum) => `${sum.toLocaleString('ru-RU')} ${SHOP.currency}`
export const sumOf = (cart) => cart.reduce((sum, item) => sum + item.price * item.count, 0)
export const countOf = (cart) => cart.reduce((count, item) => count + item.count, 0)

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('pizza-cart')) ?? []
  } catch {
    return []
  }
}

// Свой хук: корзина и действия с ней
export function useCart() {
  const [cart, setCart] = useState(loadCart)

  // Запоминаем корзину при каждом изменении
  useEffect(() => {
    try {
      localStorage.setItem('pizza-cart', JSON.stringify(cart))
    } catch {
      // Хранилище недоступно: заказать можно, но корзина не запомнится
    }
  }, [cart])

  // item: { key, name, info, price }. Одинаковые товары складываем вместе
  function add(item) {
    setCart((prev) =>
      prev.some((old) => old.key === item.key)
        ? prev.map((old) => (old.key === item.key ? { ...old, count: old.count + 1 } : old))
        : [...prev, { ...item, count: 1 }],
    )
  }

  function remove(key) {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, count: item.count - 1 } : item))
        .filter((item) => item.count > 0),
    )
  }

  return { cart, add, remove }
}
