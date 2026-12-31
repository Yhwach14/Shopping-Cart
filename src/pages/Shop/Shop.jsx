import { useProducts } from '../../hooks/useProducts'
import ProductCard from '../../components/ProductCard/ProductCard'

export default function Shop() {
  const { products, loading, error } = useProducts()

  if (loading) return <p>Loading products…</p>

  if (error) {
    return (
      <p role="alert" className="error">
        Could not load products: {error}
      </p>
    )
  }

  return (
    <section>
      <h1>Shop</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}