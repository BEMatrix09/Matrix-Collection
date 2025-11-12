"use client";

import Link from "next/link";

export default function Products() {
  return (
    <div className="products-page">
      <div className="overlay">
        <h1>Products</h1>
        <p className="small-note">Click any collection:</p>

        <div className="collection-options">
          <Link href="/products/men" className="collection-card men-card">
            <span>Men Collection</span>
          </Link>

          <Link href="/products/women" className="collection-card women-card">
            <span>Women Collection</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
