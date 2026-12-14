import json, base64, html, os

HERE = os.path.dirname(os.path.abspath(__file__))

products = json.load(open(os.path.join(HERE, "confirmed_products.json")))
logo_b64 = open(os.path.join(HERE, "logo.b64")).read().strip()

CATALOGUE_URL = "https://claude.ai/artifact/KPSwk1JNL4VxNuMzCeSeUP"
TALLY_URL = "https://tally.so/embed/aOBZqv?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
STORE = "https://rebelzclan.myshopify.com/products/"
HERO_IMG = "images/hero-medusa.jpg"
BREAK_IMG = "images/lookbook-3.jpg"

LOOKBOOK = [
    ("images/lookbook-2.jpg", "Sporty Tracksuit", "Street portrait, daylight.", "left"),
    ("images/lookbook-1.jpg", "Heritage Leather", "Night walk, red light.", "right"),
]

def esc(s):
    return html.escape(str(s), quote=True)

def product_card(p, i):
    img = p["images"][0] if p["images"] else ""
    sizes_html = "".join(
        f'<span class="size{" soldout" if s in p["soldout"] else ""}">{esc(s)}</span>'
        for s in p["sizes"]
    )
    tag = f'<span class="ptag">{str(i+1).zfill(2)}</span>'
    return f'''
    <a class="pcard" href="{STORE}{esc(p['handle'])}" target="_blank" rel="noopener">
      <div class="pimg-wrap">{tag}<img class="pimg" src="{esc(img)}" alt="{esc(p['name'])}" loading="lazy"></div>
      <div class="pinfo">
        <div class="pcat">{esc(p['cat'])}</div>
        <div class="pname">{esc(p['name'])}</div>
        <div class="prow">
          <div class="pprice">R{p['price']:,}</div>
          <div class="psizes">{sizes_html}</div>
        </div>
      </div>
    </a>'''

cards = "\n".join(product_card(p, i) for i, p in enumerate(products))

def lookbook_row(img, title, caption, side):
    return f'''
    <div class="lbrow lbrow-{side}">
      <div class="lbimg-wrap"><img class="lbimg" src="{esc(img)}" alt="{esc(title)}" loading="lazy"></div>
      <div class="lbtext">
        <div class="lbnum">Look: {esc(title)}</div>
        <div class="lbtitle">{esc(caption)}</div>
      </div>
    </div>'''

lookbook_rows = "\n".join(lookbook_row(img, t, c, s) for img, t, c, s in LOOKBOOK)

html_out = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Rebelz Clan, First Drop</title>
<meta name="description" content="Rebelz Clan. Premium streetwear, limited by design. First drop December 2026. Join the Clan for early access.">
<meta property="og:title" content="Rebelz Clan, First Drop">
<meta property="og:description" content="Premium streetwear, limited by design. First drop December 2026.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rebelz Clan">
<meta name="theme-color" content="#0a0908">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/jpeg;base64,{logo_b64}">
<style>
:root{{
  --ink:#0a0908; --ink2:#141210; --paper:#e7e0d1; --paper-dim:#cfc6b0;
  --gold:#b8914a; --gold-bright:#d9b876;
  --text:#f2eee3; --text-dim:#978e7a; --line:rgba(242,238,227,.14);
}}
*{{box-sizing:border-box}}
html{{scroll-behavior:smooth}}
body{{margin:0;background:var(--ink);color:var(--text);font-family:"Helvetica Neue",Arial,sans-serif;line-height:1.5}}
img{{max-width:100%;display:block}}
a{{color:inherit;text-decoration:none}}
.serif{{font-family:Georgia,"Iowan Old Style","Times New Roman",serif}}
.wrap{{max-width:1180px;margin:0 auto;padding:0 20px}}

header{{position:sticky;top:0;z-index:50;background:rgba(10,9,8,.88);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}}
.nav{{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;gap:20px}}
.brand{{display:flex;align-items:center;gap:10px}}
.mark{{width:26px;height:26px;flex:none}}
.wordmark{{font-weight:600;letter-spacing:.1em;font-size:.92rem;white-space:nowrap}}
.navlinks{{display:flex;gap:30px;font-size:.78rem;letter-spacing:.04em;color:var(--text-dim)}}
.navlinks a{{position:relative;padding-bottom:3px}}
.navlinks a::after{{content:"";position:absolute;left:0;bottom:0;width:0;height:1px;background:var(--gold-bright);transition:width .2s ease}}
.navlinks a:hover{{color:var(--text)}}
.navlinks a:hover::after{{width:100%}}
.icon-row{{display:flex;gap:18px;align-items:center}}
.icon-row svg{{width:18px;height:18px;stroke:var(--text-dim)}}
.icon-row svg:hover{{stroke:var(--text)}}

.hero{{position:relative;padding:148px 20px 96px;border-bottom:1px solid var(--line);
  background:
    linear-gradient(180deg,rgba(10,9,8,.35) 0%,rgba(10,9,8,.6) 60%,rgba(10,9,8,.97) 100%),
    url({HERO_IMG}) center 20%/cover no-repeat;
  background-color:var(--ink)}}
.hero-inner{{max-width:620px}}
.droptag{{font-size:.74rem;letter-spacing:.06em;color:var(--gold-bright);margin-bottom:22px;display:flex;align-items:center;gap:10px}}
.droptag::before{{content:"";width:22px;height:1px;background:var(--gold-bright)}}
.hero h1{{font-size:clamp(2.6rem,7vw,5rem);margin:0 0 20px;letter-spacing:-.01em;font-weight:400;line-height:1.04}}
.hero p{{color:var(--text-dim);max-width:440px;margin:0 0 40px;font-size:1.02rem}}
.cta-row{{display:flex;gap:16px;flex-wrap:wrap}}
.btn{{display:inline-block;padding:15px 32px;border-radius:2px;font-size:.78rem;letter-spacing:.1em;
  text-transform:uppercase;font-weight:600;transition:background .2s ease,color .2s ease,border-color .2s ease}}
.btn-gold{{background:var(--gold);color:#17120a}}
.btn-gold:hover{{background:var(--gold-bright)}}
.btn-outline{{border:1px solid var(--text-dim);color:var(--text)}}
.btn-outline:hover{{border-color:var(--text)}}

.countdown{{display:flex;gap:34px;margin:56px 0 0}}
.cnum{{font-size:1.9rem;font-weight:400;color:var(--text)}}
.clabel{{font-size:.68rem;letter-spacing:.08em;color:var(--text-dim);margin-top:2px}}
.cs-label{{font-size:.72rem;letter-spacing:.08em;color:var(--gold-bright);margin-bottom:10px}}

section{{padding:88px 20px}}
#shop{{border-bottom:1px solid var(--line)}}
.section-head{{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:44px;flex-wrap:wrap;gap:14px;
  border-bottom:1px solid var(--line);padding-bottom:22px}}
.section-head h2{{font-size:1.9rem;margin:0;font-weight:400}}
.section-head .sub{{color:var(--text-dim);font-size:.88rem;max-width:280px;text-align:right}}

.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:1px;background:var(--line);border:1px solid var(--line)}}
.pcard{{background:var(--ink);transition:background .2s ease}}
.pcard:hover{{background:var(--ink2)}}
.pimg-wrap{{position:relative;aspect-ratio:4/5;background:#1a1816;overflow:hidden}}
.pimg{{width:100%;height:100%;object-fit:cover;transition:transform .5s ease}}
.pcard:hover .pimg{{transform:scale(1.04)}}
.ptag{{position:absolute;top:12px;left:12px;font-size:.68rem;color:var(--text-dim);background:rgba(10,9,8,.6);
  padding:3px 7px;z-index:2}}
.pinfo{{padding:18px 18px 22px}}
.pcat{{font-style:italic;font-size:.82rem;color:var(--text-dim)}}
.pname{{font-weight:400;margin:4px 0 14px;font-size:1.08rem}}
.prow{{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}}
.pprice{{color:var(--gold-bright);font-size:.9rem}}
.psizes{{display:flex;gap:10px;flex-wrap:wrap}}
.size{{font-size:.74rem;color:var(--text-dim);border-bottom:1px solid var(--line);padding-bottom:1px}}
.size.soldout{{text-decoration:line-through;opacity:.35}}

.catalogue-cta{{border:1px solid var(--line);padding:44px;text-align:center;margin-top:48px}}
.catalogue-cta h3{{margin:0 0 10px;font-size:1.3rem;font-weight:400}}
.catalogue-cta p{{color:var(--text-dim);max-width:460px;margin:0 auto 26px}}

.edbreak{{position:relative;min-height:62vh;display:flex;align-items:flex-end;border-bottom:1px solid var(--line);
  background:linear-gradient(0deg,rgba(10,9,8,.9) 0%,rgba(10,9,8,.1) 45%),url({BREAK_IMG}) center 28%/cover no-repeat}}
.edbreak-text{{padding:48px 20px;max-width:560px}}
.edbreak-text .serif{{font-size:clamp(1.6rem,3.4vw,2.3rem);line-height:1.3;font-weight:400}}

#lookbook{{border-bottom:1px solid var(--line)}}
.lbrow{{display:grid;grid-template-columns:1.2fr 1fr;gap:56px;align-items:center;padding:36px 0}}
.lbrow+.lbrow{{border-top:1px solid var(--line)}}
.lbrow-right{{grid-template-columns:1fr 1.2fr}}
.lbrow-right .lbimg-wrap{{order:2}}
.lbimg-wrap{{aspect-ratio:4/5;overflow:hidden;background:var(--ink2)}}
.lbimg{{width:100%;height:100%;object-fit:cover}}
.lbnum{{font-size:.76rem;color:var(--text-dim);margin-bottom:14px}}
.lbtitle{{font-size:clamp(1.3rem,2.4vw,1.9rem);font-weight:400;max-width:320px}}
@media (max-width:760px){{
  .lbrow,.lbrow-right{{grid-template-columns:1fr;gap:20px}}
  .lbrow-right .lbimg-wrap{{order:0}}
}}

#waitlist{{background:var(--paper);color:var(--ink);border-bottom:1px solid var(--line)}}
.waitlist{{max-width:640px;margin:0 auto;text-align:left}}
.waitlist .cs-label{{color:#6b5225}}
.waitlist h2{{margin:0 0 14px;font-size:2rem;font-weight:400}}
.waitlist p{{color:#4d473a;margin:0 0 32px;max-width:420px}}
.tally-frame{{width:100%;border:none}}

footer{{padding:56px 20px 28px}}
.foot-grid{{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:40px;padding-bottom:36px;border-bottom:1px solid var(--line)}}
.foot-brand .wordmark{{display:block;margin-bottom:14px;font-size:1rem}}
.foot-brand p{{color:var(--text-dim);font-size:.88rem;max-width:300px}}
.foot-col h4{{font-size:.72rem;letter-spacing:.06em;color:var(--text-dim);margin:0 0 16px;font-weight:400}}
.foot-col a,.foot-col div{{display:block;font-size:.88rem;margin-bottom:10px;color:var(--text)}}
.foot-bottom{{padding-top:22px;color:var(--text-dim);font-size:.78rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}}
@media (max-width:760px){{.foot-grid{{grid-template-columns:1fr;gap:28px}}}}

@media (max-width:640px){{
  .navlinks{{display:none}}
  section{{padding:60px 16px}}
  .countdown{{gap:20px}}
  .cnum{{font-size:1.5rem}}
  .section-head{{flex-direction:column;align-items:flex-start}}
  .section-head .sub{{text-align:left}}
}}
</style>
</head>
<body>

<header>
  <div class="nav wrap">
    <div class="brand">
      <svg class="mark" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 1L25 13L13 25L1 13Z" stroke="#d9b876" stroke-width="1"/>
        <text x="13" y="17" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#d9b876">R</text>
      </svg>
      <div class="wordmark">REBELZ CLAN</div>
    </div>
    <nav class="navlinks">
      <a href="#drop">The Drop</a>
      <a href="#shop">Shop</a>
      <a href="#lookbook">Lookbook</a>
      <a href="#waitlist">Join the Clan</a>
    </nav>
    <div class="icon-row">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
    </div>
  </div>
</header>

<section class="hero" id="drop">
  <div class="wrap hero-inner">
    <div class="droptag">DROP 001 / DECEMBER 2026</div>
    <h1 class="serif">Built for the few.</h1>
    <p>Premium streetwear, limited by design. The First Drop moves from South Africa to Nigeria and beyond.</p>
    <div class="cta-row">
      <a class="btn btn-gold" href="#shop">Shop the Drop</a>
      <a class="btn btn-outline" href="#waitlist">Join the Clan</a>
    </div>
    <div class="cs-label" id="csLabel">Launching In</div>
    <div class="countdown" id="countdown">
      <div><div class="cnum" id="cd-d">00</div><div class="clabel">Days</div></div>
      <div><div class="cnum" id="cd-h">00</div><div class="clabel">Hrs</div></div>
      <div><div class="cnum" id="cd-m">00</div><div class="clabel">Min</div></div>
      <div><div class="cnum" id="cd-s">00</div><div class="clabel">Sec</div></div>
    </div>
  </div>
</section>

<section id="shop">
  <div class="wrap">
    <div class="section-head">
      <h2 class="serif">Confirmed pieces</h2>
      <div class="sub">Live prices and sizes, straight from the Rebelz Clan store.</div>
    </div>
    <div class="grid">
      {cards}
    </div>
    <div class="catalogue-cta">
      <h3 class="serif">New arrivals and full lookbook</h3>
      <p>Browse every piece, including new arrivals pending confirmation, in the full Rebelz Clan catalogue.</p>
      <a class="btn btn-gold" href="{CATALOGUE_URL}" target="_blank" rel="noopener">View full catalogue</a>
    </div>
  </div>
</section>

<div class="edbreak">
  <div class="edbreak-text wrap">
    <p class="serif">Not made for everyone. Made for the ones who show up at dusk, on the roof, in the one piece that says it without saying anything.</p>
  </div>
</div>

<section id="lookbook">
  <div class="wrap">
    <div class="section-head">
      <h2 class="serif">Lookbook</h2>
      <div class="sub">The pieces, worn.</div>
    </div>
    {lookbook_rows}
  </div>
</section>

<section id="waitlist">
  <div class="wrap waitlist">
    <div class="cs-label">Private access</div>
    <h2 class="serif">Join the Clan before the doors open.</h2>
    <p>First access to checkout, before the drop goes public.</p>
    <iframe class="tally-frame" data-tally-src="{TALLY_URL}" height="300" title="Rebelz Clan waitlist"></iframe>
  </div>
</section>

<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <div class="wordmark">REBELZ CLAN</div>
        <p>Premium streetwear, limited by design. Est. 2026.</p>
      </div>
      <div class="foot-col">
        <h4>Navigate</h4>
        <a href="#drop">The Drop</a>
        <a href="#shop">Shop</a>
        <a href="#lookbook">Lookbook</a>
        <a href="#waitlist">Join the Clan</a>
      </div>
      <div class="foot-col">
        <h4>Shipping</h4>
        <div>South Africa</div>
        <div>Nigeria</div>
        <div>Rest of world on request</div>
      </div>
    </div>
    <div class="wrap foot-bottom">
      <div>&copy; 2026 Rebelz Clan. All rights reserved.</div>
      <div>First Drop, December 2026</div>
    </div>
  </div>
</footer>

<script>
(function(){{
  var launch = new Date("2026-12-20T00:00:00+02:00").getTime();
  function tick(){{
    var now = Date.now();
    var dist = Math.max(0, launch - now);
    var d = Math.floor(dist/(1000*60*60*24));
    var h = Math.floor((dist%(1000*60*60*24))/(1000*60*60));
    var m = Math.floor((dist%(1000*60*60))/(1000*60));
    var s = Math.floor((dist%(1000*60))/1000);
    document.getElementById("cd-d").textContent = String(d).padStart(2,"0");
    document.getElementById("cd-h").textContent = String(h).padStart(2,"0");
    document.getElementById("cd-m").textContent = String(m).padStart(2,"0");
    document.getElementById("cd-s").textContent = String(s).padStart(2,"0");
    document.getElementById("csLabel").textContent = dist === 0 ? "The drop is live" : "Launching In";
  }}
  tick(); setInterval(tick, 1000);
}})();
</script>
<script async src="https://tally.so/widgets/embed.js"></script>
</body>
</html>'''

open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(html_out)
print("bytes:", len(html_out))
print("em dash count:", html_out.count("—"))
