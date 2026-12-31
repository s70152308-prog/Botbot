import { useState } from 'react'
import Builder from './components/Builder.jsx'
import Cart from './components/Cart.jsx'
import Pizza from './components/Pizza.jsx'
import { OTHER, PIZZAS, SHOP } from './settings.js'
import { vibrate } from './telegram.js'
import { countOf, money, sumOf, useCart } from './useCart.js'

export default function App() {
  const { cart, add, remove } = useCart()
  const [pizza, setPizza] = useState(null) // какая пицца открыта
  const [cartOpen, setCartOpen] = useState(false)

  function addItem(item) {
    vibrate()
    add(item)
  }

  return (
    <>
      <header>
        <div>
          <h1>{SHOP.name}</h1>
          <p>{SHOP.info}</p>
          <p>От {money(SHOP.freeFrom)} привезём бесплатно</p>
        </div>
        <Pizza className="hero" toppings={['pepperoni', 'olive', 'basil']} />
      </header>

      <main>
        <h2>Пицца</h2>
        {PIZZAS.map((item) => (
          <button className="card" key={item.id} onClick={() => setPizza(item)}>
            <Pizza toppings={item.toppings} />
            <span className="grow">
              <b>{item.name}</b>
              <small>{item.info}</small>
              <span className="price">от {money(item.price)}</span>
            </span>
          </button>
        ))}

        <h2>Закуски и напитки</h2>
        {OTHER.map((item) => (
          <div className="card small" key={item.id}>
            <span className="icon">{item.icon}</span>
            <span className="grow">
              <b>{item.name}</b>
              <small>{item.info}</small>
            </span>
            <button
              className="price"
              aria-label={`В корзину: ${item.name}, ${money(item.price)}`}
              onClick={() => addItem({ key: item.id, name: item.name, info: item.info, price: item.price })}
            >
              {money(item.price)}
            </button>
          </div>
        ))}
      </main>

      {cart.length > 0 && (
        <div className="bar">
          <button className="main-button" onClick={() => setCartOpen(true)}>
            <span>Корзина: {countOf(cart)}</span>
            <span>{money(sumOf(cart))}</span>
          </button>
        </div>
      )}

      {pizza && <Builder pizza={pizza} onAdd={addItem} onClose={() => setPizza(null)} />}
      {cartOpen && <Cart cart={cart} onAdd={addItem} onRemove={remove} onClose={() => setCartOpen(false)} />}
    </>
  )
}
