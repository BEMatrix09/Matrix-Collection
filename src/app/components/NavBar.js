"use client";
import Link from "next/link";

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="container" style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
        <div className="brand">Matrix-Collection</div>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/products" style={{marginLeft:20}}>Products</Link>
          <Link href="/about" style={{marginLeft:20}}>About</Link>
          <Link href="/contact" style={{marginLeft:20}}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
