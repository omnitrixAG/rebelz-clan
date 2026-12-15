import products from "../data/products.json";
import campaignData from "../data/campaigns.json";
import { getActiveCampaign } from "../campaign";
import { formatPrice, useCurrency } from "../currency";

const activeCampaign = getActiveCampaign(campaignData);
const featuredSet = new Set(activeCampaign.handles);
const sortedProducts = [...products].sort((a, b) => {
  const af = featuredSet.has(a.handle) ? 0 : 1;
  const bf = featuredSet.has(b.handle) ? 0 : 1;
  return af - bf;
});

export default function ProductGrid() {
  const { code } = useCurrency();
  return (
    <section id="drop" className="wrap">
      <div className="section-head">
        <h2>The Drop</h2>
        <span className="count">{activeCampaign.headline} · {products.length} pieces</span>
      </div>
      {code !== "NGN" && (
        <p className="price-note">Prices shown in {code} are an approximate guide. Checkout runs in Naira.</p>
      )}
      <div className="grid">
        {sortedProducts.map((p) => (
          <div className="card" key={p.handle}>
            <div className="card-media">
              <img className="media-front" src={p.images?.[0]} alt={p.name} loading="lazy" />
              {p.images?.[1] && (
                <img className="media-back" src={p.images[1]} alt={`${p.name}, detail`} loading="lazy" />
              )}
              {featuredSet.has(p.handle) && <span className="featured-tag">Featured</span>}
              {p.soldout?.length > 0 && (
                <span className="soldout-tag">{p.soldout.join(", ")} sold out</span>
              )}
            </div>
            <div className="card-body">
              <p className="card-name">{p.name}</p>
              <div className="card-meta">
                <span>{p.cat}</span>
                <span>{formatPrice(p.price, code)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
