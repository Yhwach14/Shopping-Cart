const ProductCard = ({ product }) => (
  <article>
    <img src={product.image} alt={product.title} width="150" height="150"
         style={{ objectFit: 'contain' }} />
    <h2>{product.title}</h2>
    <p>${product.price.toFixed(2)}</p>
  </article>
);

export default ProductCard;