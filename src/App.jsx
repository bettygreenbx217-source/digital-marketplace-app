import { useMemo, useState } from 'react';
import { Search, ShoppingBag, Menu, ArrowUpRight, ShieldCheck, Zap, Headphones, X } from 'lucide-react';

const products = [
  { id: 1, name: 'Digital Gift Cards', category: 'Gift cards', price: 'From ₦5,000', description: 'Shop digital gift cards with clear delivery details.', tag: 'Popular', icon: '🎁' },
  { id: 2, name: 'Software Subscriptions', category: 'Subscriptions', price: 'From ₦3,500', description: 'Useful software plans and subscription services.', tag: 'Digital', icon: '💻' },
  { id: 3, name: 'Website Templates', category: 'Templates', price: 'From ₦2,000', description: 'Ready-to-customize templates for your next project.', tag: 'Creator pick', icon: '🎨' },
  { id: 4, name: 'Business Leads', category: 'Business tools', price: 'Request a quote', description: 'Permission-based business leads with source and consent information.', tag: 'Verified sourcing', icon: '📈' },
  { id: 5, name: 'Design Assets', category: 'Templates', price: 'From ₦1,500', description: 'Digital assets to help you create and launch faster.', tag: 'Instant access', icon: '🧩' },
  { id: 6, name: 'Productivity Tools', category: 'Subscriptions', price: 'From ₦2,500', description: 'Tools and resources for work, learning and productivity.', tag: 'Useful', icon: '⚡' }
];
const categories = ['All products', 'Gift cards', 'Subscriptions', 'Templates', 'Business tools'];

export default function App() {
  const [category, setCategory] = useState('All products');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState('');
  const visible = useMemo(() => products.filter(p =>
    (category === 'All products' || p.category === category) &&
    (p.name + ' ' + p.description).toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  function addToCart(product) {
    setCart(items => [...items, product]);
    setNotice(product.name + ' added to your enquiry basket.');
    window.setTimeout(() => setNotice(''), 2600);
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">P</span><span>plug<span className="brand-light">market</span></span></a>
      <nav className="desktop-nav"><a href="#products">Explore</a><a href="#how">How it works</a><a href="#support">Support</a></nav>
      <div className="header-actions"><button className="cart-button" onClick={() => setNotice('Your basket has ' + cart.length + ' item(s). Checkout will be enabled soon.')}><ShoppingBag size={18}/><span>Basket</span><b>{cart.length}</b></button><button className="menu-button" aria-label="Menu"><Menu/></button></div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> YOUR DIGITAL MARKETPLACE</div>
          <h1>Everything digital.<br/><span>All in one place.</span></h1>
          <p>Discover useful digital products, subscriptions and business tools — with a simple, transparent buying experience.</p>
          <a className="primary-button" href="#products">Explore marketplace <ArrowUpRight size={18}/></a>
          <div className="trust-line"><ShieldCheck size={16}/> Clear product details <span>·</span> Helpful support</div>
        </div>
        <div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="glass-card main-card"><div className="card-top"><span>MARKETPLACE PICKS</span><span className="live-dot">● LIVE</span></div><div className="floating-icon">✦</div><h3>Find your next<br/>digital solution.</h3><div className="mini-products"><span>🎁</span><span>💻</span><span>🎨</span><span>📈</span></div><div className="card-bottom"><span>Discover something useful</span><ArrowUpRight size={17}/></div></div><div className="float-tag tag-a">⚡ Digital-first</div><div className="float-tag tag-b">✦ Made simple</div></div>
      </section>

      <section className="benefits" id="how"><div><ShieldCheck/><span><b>Transparent listings</b><small>Know what you're buying</small></span></div><div><Zap/><span><b>Simple experience</b><small>Find what you need faster</small></span></div><div><Headphones/><span><b>Customer support</b><small>Help when you need it</small></span></div></section>

      <section className="catalog" id="products">
        <div className="section-heading"><div><div className="eyebrow">THE COLLECTION</div><h2>Explore products</h2><p>Browse digital products and services selected to help you move forward.</p></div><div className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products"/></div></div>
        <div className="filters">{categories.map(c => <button key={c} className={category === c ? 'filter active' : 'filter'} onClick={() => setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{visible.map(p => <article className="product-card" key={p.id}><div className="product-visual"><span className="product-icon">{p.icon}</span><span className="product-tag">{p.tag}</span></div><div className="product-info"><span className="product-category">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="product-footer"><b>{p.price}</b><button onClick={() => addToCart(p)} aria-label={'Add ' + p.name}><ArrowUpRight size={18}/></button></div></div></article>)}</div>
        {visible.length === 0 && <div className="empty-state">No products match that search. Try another term.</div>}
      </section>

      <section className="cta" id="support"><div><div className="eyebrow">NEED A HAND?</div><h2>Not sure where to start?</h2><p>Tell us what you're looking for and our team can help you find the right digital solution.</p></div><a href="mailto:support@example.com" className="secondary-button">Contact support <ArrowUpRight size={17}/></a></section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark">P</span><span>plug<span className="brand-light">market</span></span></a><span>© {new Date().getFullYear()} PlugMarket. Built for digital commerce.</span><span>Terms · Privacy</span></footer>
    {notice && <div className="toast"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss"><X size={16}/></button></div>}
  </div>;
}