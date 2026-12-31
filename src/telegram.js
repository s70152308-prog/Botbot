// Объект Telegram. Его даёт скрипт, подключённый в index.html
export const tg = window.Telegram?.WebApp

tg?.ready()  // страница загрузилась
tg?.expand() // открыть на всю высоту

if (tg?.isVersionAtLeast('6.1')) {
  tg.setHeaderColor('#c81e1e')
  tg.setBackgroundColor('#ffffff')
}
if (tg?.isVersionAtLeast('7.7')) tg.disableVerticalSwipes()

// Телефон чуть вибрирует
export function vibrate() {
  if (tg?.isVersionAtLeast('6.1')) tg.HapticFeedback.impactOccurred('light')
}

// Отправляем заказ боту. Возвращает текст ошибки или пустую строку.
// Telegram принимает заказ, только если сайт открыт большой кнопкой
// под полем ввода. В этом случае initData пустая.
export function sendOrder(order) {
  if (!tg || tg.platform === 'unknown' || tg.initData) {
    return 'Чтобы заказать, напишите боту /start и откройте меню кнопкой под полем ввода.'
  }
  const text = JSON.stringify(order)
  if (new Blob([text]).size > 4096) return 'Заказ слишком большой. Разделите его на два.'
  try {
    localStorage.removeItem('pizza-cart') // заказ отправлен, корзина больше не нужна
  } catch {
    // Хранилище недоступно, очищать нечего
  }
  tg.sendData(text) // бот получит заказ, а сайт закроется
  return ''
}
