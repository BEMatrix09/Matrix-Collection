"use client";

import ProductCard from "./components/ProductCard";


const shoes = [
  { title: "Runner Pro", price: 2499, img: "/images/shoe1.jpg" },
  { title: "Street Glide", price: 2999, img: "/images/shoe2.jpg" },
  { title: "Trail Master", price: 1999, img: "/images/shoe3.jpg" },
];
const shirts = [
  { title: "Casual Shirt", price: 999, img: "/images/shirt1.jpg" },
  { title: "Formal Shirt", price: 1299, img: "/images/shirt2.jpg" },
  { title: "Linen Shirt", price: 1099, img: "/images/shirt3.jpg" },
];
const tshirts = [
  { title: "Graphic Tee", price: 499, img: "/images/tshirt1.jpg" },
  { title: "Basic Tee", price: 399, img: "/images/tshirt2.jpg" },
  { title: "V-Neck Tee", price: 449, img: "/images/tshirt3.jpg" },
];

function handleBuy(name) {
  alert(`Thanks for click on ${name}`);
}

export default function Home() {
  return (
    <>
      <h1>Welcome to Matrix-Collection</h1>
      <p className="small-note">Find quality shoes, shirts and t-shirts. Click and  Buy for Fast.</p>

      <section className="section">
        <h2>Shoes</h2>
        <div className="grid-3">
          {shoes.map((p) => <ProductCard key={p.title} {...p} onBuy={handleBuy} />)}
        </div>
      </section>

      <section className="section">
        <h2>Shirts</h2>
        <div className="grid-3">
          {shirts.map((p) => <ProductCard key={p.title} {...p} onBuy={handleBuy} />)}
        </div>
      </section>

      <section className="section">
        <h2>T-Shirts</h2>
        <div className="grid-3">
          {tshirts.map((p) => <ProductCard key={p.title} {...p} onBuy={handleBuy} />)}
        </div>
      </section>
    </>
  );
}
