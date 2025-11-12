export default function About() {
  return (
    <>
      <section className="about-container">
        <h1 className="about-title">About Matrix-Collection</h1>
        <p className="about-intro">
          Welcome to <strong>Matrix-Collection</strong> — your destination for stylish
          and comfortable fashion. Our store features a wide range of shoes, shirts, and
          t-shirts designed to fit every lifestyle and budget.
        </p>

        <div className="about-columns">
          <div className="about-card">
            <h3>About the Shop</h3>
            <p>
              Matrix-Collection is a demo ecommerce project created to learn and practice
              building professional, responsive web applications using <strong>Next.js</strong>.
              It demonstrates a clean UI and scalable frontend structure.
            </p>
            <p className="small-note">Shop Information:</p>
            <ul>
              <li><strong>Address:</strong> 123 Market Lane, Nashik, Maharashtra</li>
              <li><strong>Open Hours:</strong> Mon - Sat, 10:00 AM - 7:00 PM</li>
              <li><strong>Contact:</strong> +91 123456789</li>
            </ul>
          </div>

          <div className="about-card">
            <h3>Product Information</h3>
            <p>
              <strong>Shoes:</strong> Casual and athletic designs focused on comfort and durability.<br />
              <strong>Shirts:</strong> Premium formal and casual shirts in breathable fabrics.<br />
              <strong>T-Shirts:</strong> Cotton and blended tees in multiple colors and fits.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
