"use client";

import NavBar from "../../components/NavBar";
import ProductCard from "../../components/ProductCard";

const menShoes = [
  { title: "AirZoom Alpha", price: 2499, img: "/images/men-shoe1.jpg" },
  { title: "Urban Flex", price: 2999, img: "/images/men-shoe2.jpg" },
  { title: "Trail Runner", price: 1999, img: "/images/men-shoe3.jpg" },
  { title: "Road King", price: 2199, img: "/images/men-shoe4.jpg" },
  { title: "Classic Fit", price: 1899, img: "/images/men-shoe5.jpg" },
  { title: "Power Sprint", price: 2599, img: "/images/men-shoe6.jpg" },
  { title: "AirZoom Alpha", price: 2499, img: "/images/men-shoe1.jpg" },
  { title: "Trail Runner", price: 1999, img: "/images/men-shoe3.jpg" },
];

function handleBuy(name) {
  alert(`Thanks for choosing ${name}! (Demo buy)`);
}

export default function MenCollection() {
  return (
    <>
      <div className="collection-container">
        <h1>Men Collection</h1>
        <p className="small-note">
          Top trending men's shoes for your style & comfort
        </p>
        <div className="product-grid">
          {menShoes.map((p, index) => (
            <ProductCard key={`${p.title}-${index}`} {...p} onBuy={handleBuy} />
          ))}
        </div>
      </div>
    </>
  );
}
