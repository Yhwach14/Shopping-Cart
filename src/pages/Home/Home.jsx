import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <p className="hero__eyebrow">Fake Store</p>
        <h1 className="hero__title">Everyday essentials, delivered.</h1>
        <p className="hero__lede">
          Browse a curated catalogue of electronics, clothing and accessories —
          add what you need and check out in seconds.
        </p>
        <Link to="/shop" className="btn btn--primary">
          Shop now
        </Link>
      </section>
    </main>
  )
}