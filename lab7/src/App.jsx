import Header from "./components/Header";
import Content from "./components/Content";
import GoodsCard from "./components/GoodsCard";
import "./App.css";

const goods = [
  {
    id: 1,
    name: "Навушники",
    price: 1299,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 2,
    name: "Годинник",
    price: 2499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Фотоапарат",
    price: 8999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 4,
    name: "Рюкзак",
    price: 1599,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 5,
    name: "Сонцезахисні окуляри",
    price: 799,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 6,
    name: "Кросівки",
    price: 2199,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  }
];

function App() {
  return (
      <div className="app">
        <Header />

        <Content />

        <section className="goods-section">
          <h2>Галерея товарів</h2>

          <div className="goods-grid">
            {goods.map((good) => (
                <GoodsCard
                    key={good.id}
                    image={good.image}
                    name={good.name}
                    price={good.price}
                />
            ))}
          </div>
        </section>
      </div>
  );
}

export default App;
