import { useState } from 'react'
import { EXTRAS, SIZES } from '../settings.js'
import { money } from '../useCart.js'
import Pizza from './Pizza.jsx'

// Окно пиццы: выбираем размер и добавки
export default function Builder({ pizza, onAdd, onClose }) {
  const [size, setSize] = useState(SIZES[1])
  const [extras, setExtras] = useState([])

  // Чего на пицце ещё нет, то можно добавить
  const allowed = EXTRAS.filter((extra) => !pizza.toppings.includes(extra.id))
  const chosen = allowed.filter((extra) => extras.includes(extra.id))
  const price = pizza.price + size.plus + chosen.reduce((sum, extra) => sum + extra.price, 0)

  function toggle(id) {
    setExtras((prev) => (prev.includes(id) ? prev.filter((old) => old !== id) : [...prev, id]))
  }

  function addToCart() {
    onAdd({
      key: [pizza.id, size.id, ...chosen.map((extra) => extra.id)].join('-'),
      name: pizza.name,
      info: [size.name, ...chosen.map((extra) => `+ ${extra.name.toLowerCase()}`)].join(', '),
      price,
    })
    onClose()
  }

  return (
    <dialog
      className="sheet"
      aria-labelledby="pizza-title"
      ref={(node) => { if (node && !node.open) node.showModal() }}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <button className="close" aria-label="Закрыть" onClick={onClose}>×</button>
      <div className="plate">
        <div className="sized" style={{ transform: `scale(${size.scale})` }}>
          <Pizza toppings={[...pizza.toppings, ...chosen.map((extra) => extra.id)]} />
        </div>
      </div>

      <h2 id="pizza-title">{pizza.name}</h2>
      <p className="muted">{pizza.info}</p>

      <div className="sizes" role="group" aria-label="Размер">
        {SIZES.map((option) => (
          <button key={option.id} aria-pressed={option === size} onClick={() => setSize(option)}>
            {option.name}
          </button>
        ))}
      </div>

      <h3>Добавить</h3>
      <div className="extras">
        {allowed.map((extra) => (
          <button key={extra.id} aria-pressed={extras.includes(extra.id)} onClick={() => toggle(extra.id)}>
            {extra.name} +{extra.price}
          </button>
        ))}
      </div>

      <button className="main-button" onClick={addToCart}>В корзину за {money(price)}</button>
    </dialog>
  )
}
