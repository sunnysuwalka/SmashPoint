import { useState } from "react";
import { useLocation } from "react-router-dom";

// Placeholder menu. Add image: "/path.jpg" to a dish to replace its placeholder.
const MENU = {
  "Quick bites": [
    { id: "fries", name: "Peri peri fries", note: "Crisp, with garlic mayo", price: 120, veg: true },
    { id: "sandwich", name: "Grilled cheese sandwich", note: "Three cheeses, mint chutney", price: 150, veg: true },
    { id: "wrap", name: "Chicken tikka wrap", note: "Onion, slaw and smoky sauce", price: 190, veg: false },
    { id: "maggi", name: "Masala Maggi", note: "Loaded with veggies", price: 90, veg: true },
  ],
  "Post-game plates": [
    { id: "bowl", name: "Paneer rice bowl", note: "Herbed rice and grilled paneer", price: 220, veg: true },
    { id: "eggs", name: "Egg bhurji pav", note: "Two buttered pav", price: 140, veg: false },
    { id: "burger", name: "Chicken burger", note: "Served with fries", price: 230, veg: false },
  ],
  Drinks: [
    { id: "lime", name: "Fresh lime soda", note: "Sweet, salted or both", price: 70, veg: true },
    { id: "coffee", name: "Cold coffee", note: "Thick and chilled", price: 130, veg: true },
    { id: "shake", name: "Banana protein shake", note: "Milk, banana, whey", price: 180, veg: true },
    { id: "water", name: "Water bottle", note: "1 litre", price: 20, veg: true },
  ],
};
const ITEMS = Object.values(MENU).flat();
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turf-lit";

const Cafe = ({ onPlaceOrder = (order) => console.log("Order", order) }) => {
  const booking = useLocation().state; // set when the user arrives from the booking page
  const [category, setCategory] = useState("Quick bites");
  const [vegOnly, setVegOnly] = useState(false);
  const [cart, setCart] = useState({});

  const change = (id, step) =>
    setCart((c) => ({ ...c, [id]: Math.min(10, Math.max(0, (c[id] || 0) + step)) }));

  const lines = ITEMS.filter((i) => cart[i.id] > 0).map((i) => ({ ...i, qty: cart[i.id] }));
  const count = lines.reduce((n, i) => n + i.qty, 0);
  const total = lines.reduce((n, i) => n + i.qty * i.price, 0);
  const shown = MENU[category].filter((i) => !vegOnly || i.veg);

  return (
    <main className="min-h-screen bg-cream-chalk pt-12 font-inter text-ink">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
        <h1 className="font-jost text-3xl font-bold sm:text-4xl text-turf-deep">Cafe</h1>
        <p className="mt-2 text-turf">
          {booking ? "Order now and we’ll have it ready for your game." : "Fuel up before or after your game."}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {Object.keys(MENU).map((name) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}
              className={`rounded-md border px-4 py-2 text-sm font-medium ${focus} ${
                category === name ? "border-turf bg-turf text-cream-chalk" : "border-cream-muted hover:border-turf-lit"
              }`}>
              {name}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="accent-turf" />
            Veg only
          </label>
        </div>

        <ul className="mt-6 divide-y divide-cream-muted border-y border-cream-muted">
          {shown.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-4">
              {item.image ? (
                <img src={item.image} alt={item.name} className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-md object-cover" />
              ) : (
                <div aria-hidden="true" className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-md border border-dashed border-cream-muted bg-cream text-xs text-ink/50">
                  Image
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h2 className="font-jost text-base font-semibold sm:text-lg">{item.name}</h2>
                <p className="text-sm text-ink/70">{item.note}</p>
                <p className="mt-1 text-sm">
                  <span className="font-semibold">₹{item.price}</span>
                  <span className={`ml-3 ${item.veg ? "text-turf-lit" : "text-espresso"}`}>{item.veg ? "Veg" : "Non-veg"}</span>
                </p>
              </div>
              {cart[item.id] > 0 ? (
                <div className="flex shrink-0 items-center rounded-md bg-turf text-cream-chalk">
                  <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => change(item.id, -1)} className={`px-3 py-2 ${focus}`}>−</button>
                  <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{cart[item.id]}</span>
                  <button type="button" aria-label={`Add one ${item.name}`} onClick={() => change(item.id, 1)} className={`px-3 py-2 ${focus}`}>+</button>
                </div>
              ) : (
                <button type="button" aria-label={`Add ${item.name}`} onClick={() => change(item.id, 1)}
                  className={`shrink-0 rounded-md border-2 border-turf px-4 py-2 sm:px-5 text-sm font-semibold text-turf ${focus}`}>
                  Add
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      {count > 0 && (
        <footer className="sticky bottom-0 border-t border-cream-muted bg-cream px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <p className="mx-auto mb-2 max-w-3xl text-sm text-espresso">
            This order will be served on your upcoming booking.
          </p>
          <p className="mx-auto mb-2 max-w-3xl text-sm text-turf">
            Note: This order will be served on your upcoming booking.
          </p>
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <div aria-live="polite">
              <p className="font-jost text-2xl font-bold">₹{total.toLocaleString("en-IN")}</p>
              <p className="text-sm">{count} {count === 1 ? "item" : "items"}</p>
            </div>
            <button type="button" onClick={() => onPlaceOrder({ lines, total, booking })}
              className={`rounded-md border-2 border-turf-deep bg-volt px-6 py-2 font-semibold text-turf-deep ${focus}`}>
              Place order
            </button>
          </div>
        </footer>
      )}
    </main>
  );
};

export default Cafe;