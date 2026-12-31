// Рисунок пиццы. toppings: список начинок

const SHAPES = {
  pepperoni: { count: 9, draw: <><circle r="12" fill="#b3261e" /><circle r="9.5" fill="#cf3b2b" /><circle cx="-3" cy="-3" r="1.8" fill="#8f1b16" /><circle cx="4" cy="2" r="1.8" fill="#8f1b16" /></> },
  tomato: { count: 7, draw: <><circle r="11" fill="#d8321f" /><circle r="8.5" fill="#f0654a" /><path d="M0-7V7M-6-3.5 6 3.5M-6 3.5 6-3.5" stroke="#d8321f" strokeWidth="2" /></> },
  mushroom: { count: 8, draw: <><path d="M-10 1Q-9-10 0-10T10 1Q6 4 3 2V9H-3V2Q-6 4-10 1Z" fill="#f3e6d2" stroke="#a58a68" strokeWidth="1.8" strokeLinejoin="round" /></> },
  olive: { count: 9, draw: <circle r="4.6" fill="none" stroke="#2c2a35" strokeWidth="4" /> },
  pepper: { count: 8, draw: <path d="M-9 4Q-6-8 3-7T9 3" fill="none" stroke="#3f9b3c" strokeWidth="4.5" strokeLinecap="round" /> },
  chicken: { count: 8, draw: <path d="M-9-2Q-6-9 1-7T9 0 3 8-7 6-9-2Z" fill="#f7dfae" stroke="#c98d3f" strokeWidth="2" /> },
  basil: { count: 6, draw: <><path d="M-10 0Q-2-10 10 0-2 10-10 0Z" fill="#2f8f46" /><path d="M-8 0H7" stroke="#8fd08a" strokeWidth="1.4" /></> },
}

// Раскладываем начинку по кругу: каждая следующая чуть повёрнута
function place(order, i, total) {
  const angle = i * 2.4 + order * 1.1
  const radius = 14 + 56 * Math.sqrt((i + 0.4) / total)
  return `translate(${100 + radius * Math.cos(angle)} ${100 + radius * Math.sin(angle)}) rotate(${i * 67 + order * 40})`
}

export default function Pizza({ toppings, className = '' }) {
  return (
    <svg className={`pizza ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#c9792c" />
      <circle cx="100" cy="100" r="94" fill="#eaa550" />
      <circle cx="100" cy="100" r="83" fill="#c8321f" />
      <path d="M100 21C128 17 150 32 164 51S182 86 179 108 163 147 145 163 111 180 90 178 47 165 34 145 18 107 23 83 41 45 60 33 82 23 100 21Z" fill="#ffd166" />
      <g fill="#fff0bd">
        <ellipse cx="72" cy="66" rx="15" ry="10" /><ellipse cx="134" cy="78" rx="12" ry="16" />
        <ellipse cx="62" cy="124" rx="11" ry="14" /><ellipse cx="120" cy="140" rx="17" ry="10" />
      </g>
      {toppings.flatMap((id, order) =>
        Array.from({ length: SHAPES[id].count }, (_, i) => (
          <g key={id + i} transform={place(order, i, SHAPES[id].count)}>
            {SHAPES[id].draw}
          </g>
        )),
      )}
    </svg>
  )
}
