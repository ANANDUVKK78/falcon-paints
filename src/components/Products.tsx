import './Products.css'
const Products = () => {
  return (
    <section id="products" className="products-section">
      <h3 className="products-title">
        Our Products
      </h3>

      <div className="products-grid">
        {[
          { title: "Base Coats", desc: "High-quality vibrant automotive base paints." },
          { title: "Clear Coats", desc: "Gloss and UV-resistant finishing coats." },
          { title: "Primers", desc: "Strong adhesion and smooth preparation layers." },
        ].map((product, index) => (
          <div key={index} className="product-card">
            <h4 className="product-card-title">
              {product.title}
            </h4>
            <p className="product-card-desc">
              {product.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
