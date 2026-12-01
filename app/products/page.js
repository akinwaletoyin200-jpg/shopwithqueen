"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { products } from "@/lib/products";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem("queenCart") || "[]"
    );

    setCartCount(
      savedCart.reduce((total, item) => total + item.quantity, 0)
    );
  }, []);

  const addToCart = (product) => {
    const savedCart = JSON.parse(
      localStorage.getItem("queenCart") || "[]"
    );

    const existing = savedCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existing) {
      updatedCart = savedCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...savedCart,
        { ...product, quantity: 1 },
      ];
    }

    localStorage.setItem(
      "queenCart",
      JSON.stringify(updatedCart)
    );

    setCartCount(
      updatedCart.reduce((total, item) => total + item.quantity, 0)
    );

    alert("Product added to cart successfully!");
  };

  const categories = [
    "All Categories",
    "Clothing",
    "Shoes",
    "Bags",
    "Jewelry",
    "Accessories",
    "Skincare",
    "Household",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All Categories" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main>
      {/* ANNOUNCEMENT */}
      <div className="announcement">
        ✨ SHOP WITH QUEEN | WHERE ELEGANCE CAN BE BOUGHT ✨
      </div>

      {/* HEADER */}
      <header className="header">
        <Link href="/" className="logo">
          SHOP WITH QUEEN
          <small>Where elegance can be bought</small>
        </Link>

        <Link href="/cart" className="cart">
          🛍️ <span>{cartCount}</span>
        </Link>
      </header>

      {/* SEARCH */}
      <section className="search-area">
        <input
          type="text"
          placeholder="Find Products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span>⌕</span>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">
        <div className="heading">
          <div>
            <h1>Products</h1>
            <p>Discover our beautiful collection.</p>
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <p className="product-count">
          {filteredProducts.length} Products Available
        </p>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <Link href={`/products/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                />
              </Link>

              <div className="product-info">
                <p className="category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <strong>
                  NGN {product.price.toLocaleString("en-NG")}.00
                </strong>

                <button
                  onClick={() => addToCart(product)}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty">
            <h2>No products found</h2>
            <p>Try another search or category.</p>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer>
        <h2>Shop with Queen</h2>
        <p>Where elegance can be bought.</p>
        <p>Delivery available worldwide 🌍</p>
        <a href="https://wa.me/2347026799651">
          Contact us on WhatsApp
        </a>
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        main {
          background: white;
          min-height: 100vh;
          color: #292929;
          font-family: Arial, sans-serif;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        .announcement {
          background: #f8dce2;
          color: #b94d64;
          text-align: center;
          padding: 13px;
          font-size: 13px;
        }

        .header {
          height: 85px;
          padding: 0 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #eee;
        }

        .logo {
          font-size: 18px;
          font-weight: bold;
          letter-spacing: 2px;
          text-align: center;
        }

        .logo small {
          display: block;
          font-size: 9px;
          font-weight: normal;
          margin-top: 5px;
        }

        .cart {
          font-size: 23px;
        }

        .cart span {
          background: #d94360;
          color: white;
          font-size: 12px;
          padding: 5px 8px;
          border-radius: 50%;
        }

        .search-area {
          background: #fafafa;
          padding: 35px 5%;
          display: flex;
          align-items: center;
          border-bottom: 1px solid #eee;
        }

        .search-area input {
          width: 100%;
          padding: 18px;
          border: 1px solid #ddd;
          border-radius: 12px;
          outline: none;
          font-size: 16px;
        }

        .search-area span {
          margin-left: -40px;
          font-size: 25px;
        }

        .products-section {
          padding: 50px 5%;
        }

        .heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .heading h1 {
          font-size: 25px;
        }

        .heading p,
        .product-count {
          color: #999;
        }

        select {
          padding: 14px 10px;
          border: 1px solid #ddd;
          border-radius: 12px;
          background: white;
          max-width: 52%;
        }

        .product-count {
          margin: 30px 0 20px;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 30px 18px;
        }

        .product-card img {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          border-radius: 17px;
          display: block;
        }

        .product-info {
          padding-top: 12px;
        }

        .category {
          color: #999;
          font-size: 12px;
        }

        .product-info h3 {
          font-size: 16px;
          font-weight: normal;
          margin: 8px 0;
        }

        .product-info strong {
          font-size: 15px;
        }

        .product-info button {
          width: 100%;
          padding: 13px;
          margin-top: 15px;
          background: white;
          border: 1px solid #d94360;
          color: #d94360;
          border-radius: 12px;
          font-weight: bold;
          cursor: pointer;
        }

        .product-info button:hover {
          background: #d94360;
          color: white;
        }

        .empty {
          text-align: center;
          padding: 70px 10px;
        }

        footer {
          background: #292929;
          color: white;
          text-align: center;
          padding: 40px 20px;
          line-height: 2;
        }

        footer a {
          color: #f4b8c6;
        }

        @media (min-width: 800px) {
          .product-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </main>
  );
}