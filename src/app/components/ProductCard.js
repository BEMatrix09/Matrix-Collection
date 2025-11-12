"use client";
export default function ProductCard({ title, price, img, onBuy }) {
  return (
    <div className="card">
      <img src={img} alt={title} />
      <div style={{textAlign:"center"}}>
        <div style={{fontWeight:700}}>{title}</div>
        <div className="price">₹ {price}</div>
        <button className="buy-btn" onClick={() => onBuy && onBuy(title)}>Buy</button>
      </div>
    </div>
  );
}
