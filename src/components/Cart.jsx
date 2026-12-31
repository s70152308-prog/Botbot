import { useState } from 'react'
import { SHOP } from '../settings.js'
import { sendOrder } from '../telegram.js'
import { money, sumOf } from '../useCart.js'

// Окно корзины: товары и форма заказа
export default function Cart({ cart, onAdd, onRemove, onClose }) {
  const [way, setWay] = useState('delivery')
  const [error, setError] = useState('')

  const sum = sumOf(cart)
  const delivery = way === 'delivery' && sum < SHOP.freeFrom ? SHOP.delivery : 0

  function submit(event) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget))
    setError(
      sendOrder({
        items: cart.map((item) => [item.name, item.info, item.count, item.price * item.count]),
        delivery,
        total: sum + delivery,
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: way === 'delivery' ? form.address.trim() : 'Самовывоз',
        comment: form.comment.trim(),
      }),
    )
  }

  return (
    <dialog
      className="sheet"
      aria-labelledby="cart-title"
      ref={(node) => { if (node && !node.open) node.showModal() }}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <button className="close" aria-label="Закрыть" onClick={onClose}>×</button>
      <h2 id="cart-title">Ваш заказ</h2>

      {cart.length === 0 && <p className="muted">Корзина пустая. Выберите что-нибудь в меню.</p>}

      {cart.map((item) => (
        <div className="line" key={item.key}>
          <div className="grow">
            <b>{item.name}</b>
            <small>{item.info}</small>
            <span>{money(item.price * item.count)}</span>
          </div>
          <div className="stepper">
            <button aria-label={`Убрать: ${item.name}`} onClick={() => onRemove(item.key)}>−</button>
            <span>{item.count}</span>
            <button aria-label={`Добавить: ${item.name}`} onClick={() => onAdd(item)}>+</button>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <form onSubmit={submit}>
          <div className="sizes" role="group" aria-label="Как получить">
            <button type="button" aria-pressed={way === 'delivery'} onClick={() => setWay('delivery')}>Доставка</button>
            <button type="button" aria-pressed={way === 'pickup'} onClick={() => setWay('pickup')}>Самовывоз</button>
          </div>

          <label>Имя<input name="name" required maxLength="50" autoComplete="given-name" /></label>
          <label>Телефон<input name="phone" type="tel" required minLength="7" maxLength="20" autoComplete="tel" placeholder="+992" /></label>
          {way === 'delivery' && (
            <label>Адрес<input name="address" required maxLength="150" autoComplete="street-address" placeholder="Улица, дом, квартира" /></label>
          )}
          <label>Комментарий<input name="comment" maxLength="200" /></label>

          {way === 'delivery' && (
            <p className="total"><span>Доставка</span><span>{delivery ? money(delivery) : 'бесплатно'}</span></p>
          )}
          <p className="total big"><span>Итого</span><span>{money(sum + delivery)}</span></p>
          <p className="muted">Оплата при получении.</p>

          {error && <p className="error" role="alert">{error}</p>}
          <button className="main-button">Заказать</button>
        </form>
      )}
    </dialog>
  )
}
