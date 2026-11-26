export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        <span className="product-emoji">{product.emoji}</span>
      </div>
      <div className="product-info">
        <span className="category-label">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <div><strong>₹{product.price}</strong><small> / {product.unit}</small></div>
          <button className="add-button" onClick={() => onAdd(product)}>＋ Add</button>
        </div>
      </div>
    </article>
  );
}
