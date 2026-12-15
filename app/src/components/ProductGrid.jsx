import products from "../data/products.json";

export default function ProductGrid() {
  return (
    <section id="drop" className="wrap">
      <div className="section-head reveal">
        <h2>The Drop</h2>
        <span className="count">{products.length} pieces</span>
      </div>
      <div className="grid">
        {products.map((p) => (
          <div className="card reveal" key={p.handle}>
            <div className="card-media">
              <img src={p.images?.[0]} alt={p.name} loading="lazy" />
              {p.soldout?.length > 0 && (
                <span className="soldout-tag">{p.soldout.join(", ")} sold out</span>
              )}
            </div>
            <div className="card-body">
              <p className="card-name">{p.name}</p>
              <div className="card-meta">
                <span>{p.cat}</span>
                <span>₦{p.price.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
