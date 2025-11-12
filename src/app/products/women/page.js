"use client";

import NavBar from "../../components/NavBar";
import ProductCard from "../../components/ProductCard";

const womenShoes = [
  { title: "Elegant Step", price: 2299, img: "/images/women-shoe1.jpg" },
  { title: "Street Chic", price: 2499, img: "/images/women-shoe2.jpg" },
  { title: "Floral Runner", price: 1899, img: "/images/women-shoe3.jpg" },
  { title: "Comfort Walk", price: 2099, img: "/images/women-shoe4.jpg" },
  { title: "Power Lady", price: 2799, img: "/images/women-shoe5.jpg" },
  { title: "Daily Grace", price: 1999, img: "/images/women-shoe6.jpg" },
  { title: "Street Chic", price: 2499, img: "/images/women-shoe2.jpg" },
  { title: "Elegant Step", price: 2299, img: "/images/women-shoe1.jpg" },
];

function handleBuy(name) {
  alert(`Thanks for choosing ${name}! (Demo buy)`);
}

export default function WomenCollection() {
  return (
    <>
      <div className="collection-container">
        <h1>Women Collection</h1>
        <p className="small-note">Latest and stylish women’s footwear</p>
        <div className="product-grid">
          {womenShoes.map((p, index) => (
            <ProductCard key={`${p.title}-${index}`} {...p} onBuy={handleBuy} />
          ))}
        </div>
      </div>
    </>
  );
}
