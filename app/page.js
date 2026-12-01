"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Elegant Ladies Handbag",
      price: 15000,
      image: "/products/bag4.jpg",
      category: "Bags",
    },
    {
      id: 2,
      name: "Classic Sneakers",
      price: 32000,
      image: "/products/ms2.jpg",
      category: "Shoes",
    },
    {
      id: 3,
      name: "Fashion Necklace",
      price: 8500,
      image: "/products/chain.jpg",
      category: "Jewelry",
    },
    {
      id: 4,
      name: "Luxury heels",
      price: 26000,
      image: "/products/heels2.jpg",
      category: "Shoes",
    },
  ];

  const categories = [
    { name: "Clothing", image: "/products/category-mt2.jpg" },
    { name: "Shoes", image: "/products/category-ms2.jpg" },
    { name: "Bags", image: "/products/category-bag5.jpg" },
    { name: "Jewelry", image: "/products/category-top1.jpg" },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart((previous) => [...previous, product]);
  };

  return (
    <main>
      {/* ANNOUNCEMENT BAR */}
      <div className="announcement">
        ✨ Welcome to Shop with Queen — Where elegance can be bought ✨
      </div>

      {/* CONTACT BAR */}
      <div className="contact-bar">
        <a href="https://wa.me/2347026799651" target="_blank">
          🟢 Contact Us
        </a>
        <span>🇳🇬 NGN ₦</span>
      </div>

      {/* NAVIGATION */}
      <nav className="navbar">
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <Link href="/" className="logo">
          SHOP WITH QUEEN
          <small>Where elegance can be bought</small>
        </Link>

        <Link href="/cart" className="cart-icon">
          🛍️ <span>{cart.length}</span>
        </Link>
      </nav>

      {menuOpen && (
        <div className="dropdown">
          <Link href="/">Home</Link>
          <Link href="/products">All Products</Link>
          <Link href="/cart">Shopping Cart</Link>
          <a href="https://wa.me/2347026799651">
            Contact Us
          </a>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Shop with Queen! 💕</h1>

          <p>
            Discover beautiful fashion pieces that make
            every moment elegant.
          </p>

          <div className="hero-search">
            <input
              type="text"
              placeholder="Find Products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span>⌕</span>
          </div>

          <Link href="/products" className="shop-btn">
            SHOP NOW
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2>Shop By Category</h2>
        <p className="subtitle">
          Find something beautiful for yourself.
        </p>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              href={`/products?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={index}
              style={{
                backgroundImage: `linear-gradient(0deg, rgba(0,0,0,.55), transparent), url(${category.image})`,
              }}
            >
              <div className="category-text">
                <h3>{category.name}</h3>
                <span>Explore ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">
        <div className="section-heading">
          <div>
            <h2>Our Products</h2>
            <p>Beautiful finds, just for you.</p>
          </div>

          <Link href="/products">View All →</Link>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <Link href={`/products/${product.id}`}>
                <img src={product.image} alt={product.name} />
              </Link>

              <div className="product-info">
                <p className="product-category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <strong>
                  ₦{product.price.toLocaleString("en-NG")}
                </strong>

                <button
                  onClick={() => addToCart(product)}
                  className="add-btn"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty">
            No products found. Try another search.
          </p>
        )}
      </section>

      {/* PROMOTIONAL SECTION */}
      <section className="promo">
        <h2>Elegance Starts Here ✨</h2>
        <p>
          Your favourite fashion pieces are just a click away.
        </p>

        <Link href="/products">Explore Our Collection</Link>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>Shop with Queen</h2>
        <p>Where elegance can be bought.</p>
        <p>Abuja</p>
        <p>Delivery available worldwide 🌍</p>

        <a href="https://wa.me/2347026799651">
          WhatsApp: 07026799651
        </a>

        <p className="copyright">
          © 2026 Shop with Queen. All rights reserved.
        </p>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/2347026799651"
        className="whatsapp"
        target="_blank"
      >
        ☎
      </a>

      {/* STYLING */}
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        main {
          background: white;
          color: #292929;
          font-family: Arial, sans-serif;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        button {
          cursor: pointer;
        }

        .announcement {
          background: #f8dce2;
          color: #b94d64;
          text-align: center;
          padding: 13px;
          font-size: 14px;
        }

        .contact-bar {
          display: flex;
          justify-content: space-between;
          padding: 15px 5%;
          border-bottom: 1px solid #eee;
        }

        .contact-bar a {
          background: #f7f7f7;
          padding: 10px 15px;
          border-radius: 30px;
        }

        .navbar {
          height: 85px;
          padding: 0 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #eee;
        }

        .menu-btn {
          border: none;
          background: none;
          font-size: 30px;
        }

        .logo {
          text-align: center;
          font-size: 18px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .logo small {
          display: block;
          font-size: 9px;
          letter-spacing: 1px;
          font-weight: normal;
          margin-top: 5px;
        }

        .cart-icon {
          font-size: 24px;
        }

        .cart-icon span {
          font-size: 12px;
          background: #d94360;
          color: white;
          padding: 4px 7px;
          border-radius: 50%;
        }

        .dropdown {
          display: flex;
          flex-direction: column;
          padding: 20px 5%;
          gap: 20px;
          background: #fff5f7;
        }

        .hero {
          min-height: 390px;
          background-image:
            linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)),
            url('/products/hero.jpg');
          background-size: cover;
          background-position: center;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 30px 5%;
          color: white;
        }

        .hero-content {
          width: 100%;
          max-width: 650px;
        }

        .hero h1 {
          font-size: clamp(28px, 5vw, 42px);
        }

        .hero p {
          line-height: 1.6;
        }

        .hero-search {
          display: flex;
          align-items: center;
          background: white;
          padding: 8px 15px;
          border-radius: 12px;
          margin: 25px 0;
        }

        .hero-search input {
          flex: 1;
          border: none;
          outline: none;
          padding: 12px;
          font-size: 16px;
          min-width: 0;
        }

        .hero-search span {
          color: #777;
          font-size: 27px;
        }

        .shop-btn {
          display: inline-block;
          background: #d94360;
          padding: 14px 35px;
          border-radius: 30px;
          color: white;
          font-weight: bold;
        }

        .categories,
        .products-section {
          padding: 55px 5%;
        }

        .categories h2,
        .products-section h2 {
          font-size: 26px;
        }

        .subtitle,
        .section-heading p {
          color: #888;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 30px;
        }

        .category-card {
          height: 260px;
          background-size: cover;
          background-position: center;
          border-radius: 22px;
          display: flex;
          align-items: flex-end;
          padding: 20px;
          color: white;
          transition: .3s;
        }

        .category-card:hover {
          transform: translateY(-5px);
        }

        .category-text h3 {
          font-size: 22px;
          margin-bottom: 5px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 25px;
        }

        .section-heading a {
          color: #d94360;
          font-weight: bold;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 25px 18px;
        }

        .product-card img {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          border-radius: 17px;
          display: block;
        }

        .product-info {
          padding-top: 12px;
        }

        .product-category {
          color: #999;
          font-size: 12px;
        }

        .product-info h3 {
          font-size: 16px;
          font-weight: normal;
          margin: 8px 0;
        }

        .product-info strong {
          font-size: 16px;
        }

        .add-btn {
          width: 100%;
          padding: 13px;
          margin-top: 15px;
          background: white;
          border: 1px solid #d94360;
          color: #d94360;
          border-radius: 12px;
          font-weight: bold;
        }

        .add-btn:hover {
          background: #d94360;
          color: white;
        }

        .empty {
          text-align: center;
          padding: 30px;
        }

        .promo {
          background: #f9e6eb;
          text-align: center;
          padding: 60px 20px;
        }

        .promo h2 {
          font-size: 27px;
        }

        .promo a {
          display: inline-block;
          background: #d94360;
          color: white;
          padding: 14px 25px;
          border-radius: 30px;
          margin-top: 15px;
        }

        footer {
          background: #292929;
          color: white;
          text-align: center;
          padding: 45px 20px;
          line-height: 2;
        }

        footer a {
          color: #f4b8c6;
        }

        .copyright {
          border-top: 1px solid #555;
          margin-top: 25px;
          padding-top: 20px;
          font-size: 13px;
        }

        .whatsapp {
          position: fixed;
          bottom: 25px;
          right: 20px;
          background: #25d366;
          color: white;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 25px;
          z-index: 100;
        }

        @media (max-width: 500px) {
          .hero {
            min-height: 350px;
          }

          .category-card {
            height: 210px;
          }

          .categories,
          .products-section {
            padding: 40px 5%;
           }

          .product-grid {
            gap: 20px 12px;
          }

          .product-info h3 {
            font-size: 14px;
          }
        }

        @media (min-width: 900px) {
          .category-grid {
            grid-template-columns: repeat(4, 1fr);
          }

          .product-grid {
            grid-template-columns: repeat(4, 1fr);
          }

          .hero {
            min-height: 500px;
          }
        }
      `}</style>
    </main>
  );
}