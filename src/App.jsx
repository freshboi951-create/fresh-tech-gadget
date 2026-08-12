import { useMemo, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Premium Smartphones', category: 'SMARTPHONES', price: 'Contact for price', image: '/products/phones.jpg', tag: 'POPULAR' },
  { id: 2, name: 'Premium Laptop', category: 'LAPTOPS', price: 'Contact for price', image: '/products/laptop.jpg', tag: 'FEATURED' },
  { id: 3, name: 'KLYSUPER 22.5W Power Bank', category: 'POWER & ACCESSORIES', price: 'Contact for price', image: '/products/power-bank.jpg', tag: '22.5W FAST CHARGE' },
  { id: 4, name: 'Apple Devices & Accessories', category: 'PREMIUM TECH', price: 'Contact for price', image: '/products/apple-collection.jpg', tag: 'PREMIUM' },
  { id: 5, name: 'Quality Used Phones', category: 'PHONES', price: 'Contact for price', image: '/products/phones.jpg', tag: 'AVAILABLE' },
  { id: 6, name: 'Gadgets, Sales & Repairs', category: 'FRESH TECH', price: 'Visit or contact us', image: '/products/fresh-tech-flyer.jpg', tag: 'SHOP • SELL • REPAIR' },
]

const categories = [
  ['📱', 'Smartphones', 'Latest Phones', '#products'],
  ['💻', 'Laptops', 'Powerful & Fast', '#products'],
  ['🎧', 'Accessories', 'Smart & Useful', '#products'],
  ['🔊', 'Audio', 'Sound That Matters', '#products'],
  ['⌚', 'Wearables', 'Stay Connected', '#products'],
  ['🛠️', 'Repairs', 'Professional Service', '#services'],
]

const services = [
  ['01', '📱', 'Screen Replacement', 'Professional replacement for damaged or broken screens.'],
  ['02', '🔋', 'Battery Replacement', 'Restore battery life and everyday performance.'],
  ['03', '⚙️', 'Software Repairs', 'Fix software problems, setup issues and device errors.'],
  ['04', '🔧', 'Other Repairs', 'Tell us the problem and we will help diagnose it.'],
]

function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')

  const visibleProducts = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return products
    return products.filter(p => `${p.name} ${p.category} ${p.tag}`.toLowerCase().includes(q))
  }, [search])

  const addToEnquiry = (product) => {
    setCart(current => [...current, product])
    setCartOpen(true)
  }

  const removeFromEnquiry = (index) => {
    setCart(current => current.filter((_, i) => i !== index))
  }

  const whatsappUrl = `https://wa.me/2348127092466?text=${encodeURIComponent(
`Hello Fresh Tech Gadgets 👋

I'd like to enquire about these gadgets:

${cart.map(item => `• ${item.name}`).join('\n')}

Please send me the current prices and availability.

📍 Onitsha Main Market, Anambra`
  )}`

  return (
    <div className="site">
      <div className="topbar">
        <div className="topbar-inner">
          <span>Welcome to Fresh Tech Gadgets — Your No.1 Tech Partner in Anambra</span>
          <div className="topbar-right">
            <span>📍 Onitsha, Anambra, Nigeria</span>
            <span>◷ Mon – Sat: 8:00AM – 7:00PM</span>
            <span>f</span><span>◎</span><span>◉</span>
          </div>
        </div>
      </div>

      <header className="navbar">
        <a className="brand" href="#home">
          <div className="brand-mark">F</div>
          <div><strong>FRESH <em>TECH</em></strong><small>GADGETS</small></div>
        </a>

        <div className="search-box">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for products, brands..." />
          <button onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}>🔍</button>
        </div>

        <div className="account-area">
          <span>♙</span><div><small>My Account</small><b>Login / Register</b></div>
          <span className="wishlist">♡</span><div className="wishlist"><small>Wishlist</small><b>0 saved</b></div>
        </div>

        <button className="cart-btn" onClick={() => setCartOpen(true)}>📝 <span>Enquiry</span><b>{cart.length}</b></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)}>☰</button>
      </header>

      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#products" onClick={() => setMenuOpen(false)}>Shop⌄</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Repair Services</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">LATEST TECH. BEST PRICES.</span>
            <h1>Smart Gadgets.<br /><span>Smarter Life.</span></h1>
            <p>Buy quality gadgets or get expert repairs you can trust — fast, reliable and professional.</p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#products">Shop Now →</a>
              <a className="secondary-btn" href="#services">Book a Repair ↗</a>
            </div>
            <div className="hero-checks">
              <span>✓ 100% Quality Products</span>
              <span>▣ Fast Service</span>
              <span>◌ Easy Enquiry</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="glow"></div><div className="ring"></div>
            <div className="hero-image">
              <img src="/products/apple-collection.jpg" alt="Fresh Tech gadgets" />
            </div>
            <div className="badge badge-top"><b>100%</b><small>QUALITY TECH</small></div>
            <div className="badge badge-bottom">SHOP • SELL • SWAP • REPAIR</div>
          </div>
        </section>

        <section className="category-strip">
          {categories.map(([icon, title, text, link]) => (
            <a href={link} className="category-item" key={title}>
              <span className="cat-icon">{icon}</span>
              <span><b>{title}</b><small>{text}</small></span>
            </a>
          ))}
        </section>

        <section className="feature-grid">
          <article><div><span>EXPERT</span><h3>REPAIR SERVICES</h3><p>Screen, Battery, Water Damage & More.</p><a href="#services">Book Now →</a></div><strong>🛠️</strong></article>
          <article><div><span>BEST PRICES</span><h3>GUARANTEED</h3><p>Premium gadgets at competitive prices.</p><a href="#products">Shop Now →</a></div><strong>%</strong></article>
          <article><div><span>FAST & SAFE</span><h3>SERVICE</h3><p>Quick support from Fresh Tech.</p><a href="#contact">Learn More →</a></div><strong>🚚</strong></article>
        </section>

        <section className="section products" id="products">
          <div className="section-title"><div><span>POPULAR PRODUCTS</span><h2>Quality gadgets for everyday life.</h2></div><a href="#products">View All Products →</a></div>
          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map(product => (
                <article className="product-card" key={product.id}>
                  <div className="product-photo"><img src={product.image} alt={product.name} /><span>{product.tag}</span></div>
                  <div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><div className="product-bottom"><strong>{product.price}</strong><button onClick={() => addToEnquiry(product)}>Add to Enquiry →</button></div></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results"><b>No products found.</b><p>Try phones, laptops or accessories.</p><button onClick={() => setSearch('')}>Clear Search</button></div>
          )}
        </section>

        <section className="trust-strip">
          <div>◉ <b>100% Quality</b><small>Authentic products</small></div>
          <div>♢ <b>Secure Payments</b><small>Pay safely by transfer</small></div>
          <div>✧ <b>Warranty Support</b><small>Ask about warranty</small></div>
          <div>◌ <b>Expert Support</b><small>We're here to help</small></div>
          <div>♡ <b>Trusted Store</b><small>Serving customers locally</small></div>
        </section>

        <section className="services section" id="services">
          <div className="section-head"><span>REPAIR CENTER</span><h2>Professional gadget repairs</h2><p>Bring your device in and let Fresh Tech get it working properly again.</p></div>
          <div className="service-grid">
            {services.map(([num, icon, title, text]) => <article className="service-card" key={num}><b className="service-number">{num}</b><div>{icon}</div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="repair-banner"><div><span>NEED A REPAIR?</span><h2>Let's get your device working again.</h2></div><a href="#contact">Book a Repair →</a></div>
        </section>

        <section className="section about" id="about">
          <div className="about-photo"><img src="/products/fresh-tech-flyer.jpg" alt="Fresh Tech Gadgets" /></div>
          <div><span>ABOUT FRESH TECH</span><h2>Your trusted gadget partner in Onitsha.</h2><p>Fresh Tech Gadgets provides phones, gadgets, accessories and professional repair services for customers looking for quality technology and reliable service.</p><div className="details"><span>📍 Onitsha Main Market, Anambra</span><span>📞 08127092466</span><span>💳 Bank Transfer Available</span></div></div>
        </section>

        <section className="reviews section">
          <div className="section-head"><span>WHAT OUR CUSTOMERS SAY</span><h2>Service that keeps customers coming back.</h2></div>
          <div className="review-layout">
            <div className="review-grid">
              <article><b className="avatar">C</b><div><span className="stars">★★★★★</span><p>“My phone screen was replaced quickly and the service was professional.”</p><small>— Customer, Onitsha</small></div></article>
              <article><b className="avatar">A</b><div><span className="stars">★★★★★</span><p>“Good gadgets, clear communication and helpful support.”</p><small>— Customer, Anambra</small></div></article>
              <article><b className="avatar">K</b><div><span className="stars">★★★★★</span><p>“Very professional. I would recommend Fresh Tech for repairs.”</p><small>— Customer, Nigeria</small></div></article>
            </div>
            <div className="rating"><b>4.9</b><span>/ 5</span><strong>★★★★★</strong><small>Customer satisfaction</small></div>
          </div>
        </section>

        <section className="newsletter">
          <div className="mail-icon">✉</div>
          <div><span>GET THE LATEST DEALS & OFFERS</span><h2>Stay connected with Fresh Tech.</h2><p>Contact us on WhatsApp for current gadgets, prices and availability.</p></div>
          <a className="primary-btn" href="https://wa.me/2348127092466" target="_blank" rel="noreferrer">WhatsApp Us →</a>
        </section>

        <section className="contact section" id="contact">
          <div><span>GET IN TOUCH</span><h2>Ready to get your next gadget?</h2><p>Visit Fresh Tech Gadgets at Onitsha Main Market or contact us directly for current prices, availability and professional repairs.</p><div className="details"><span>📍 Onitsha Main Market, Anambra</span><span>📞 08127092466</span><span>💳 Bank Transfer Available</span></div></div>
          <div className="contact-buttons"><a className="primary-btn" href="tel:08127092466">📞 Call Fresh Tech</a><a className="secondary-btn" href="https://wa.me/2348127092466" target="_blank" rel="noreferrer">💬 WhatsApp Us</a></div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div><a className="brand" href="#home"><div className="brand-mark">F</div><div><strong>FRESH <em>TECH</em></strong><small>GADGETS</small></div></a><p>Quality phones, gadgets, accessories and professional repairs.</p></div>
          <div className="footer-column"><h3>Quick Links</h3><a href="#home">Home</a><a href="#products">Shop</a><a href="#services">Repair Services</a><a href="#about">About Us</a><a href="#contact">Contact Us</a></div>
          <div className="footer-column"><h3>Customer Service</h3><a href="#contact">My Account</a><a href="#contact">Order Enquiry</a><a href="#services">Repair Information</a><a href="#contact">Support</a></div>
          <div className="footer-column"><h3>Contact Us</h3><span>📍 Onitsha Main Market, Anambra</span><a href="tel:08127092466">📞 08127092466</a><a href="https://wa.me/2348127092466" target="_blank" rel="noreferrer">💬 WhatsApp Us</a><span>◷ Mon – Sat: 8:00AM – 7:00PM</span></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Fresh Tech Gadgets. All rights reserved.</span><span>Phones • Gadgets • Repairs</span></div>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/2348127092466" target="_blank" rel="noreferrer" aria-label="WhatsApp">◉</a>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={e => e.stopPropagation()}>
            <div className="cart-header"><div><span>YOUR ENQUIRY</span><h2>Selected gadgets</h2></div><button onClick={() => setCartOpen(false)}>×</button></div>
            {!cart.length ? (
              <div className="empty-cart"><div>📝</div><h3>Your enquiry is empty</h3><p>Add a gadget and it will appear here.</p></div>
            ) : (
              <>
                <div className="enquiry-items">
                  {cart.map((item, index) => <div className="enquiry-item" key={`${item.id}-${index}`}><img src={item.image} alt={item.name} /><div><small>{item.category}</small><strong>{item.name}</strong><span>Contact for current price</span></div><button onClick={() => removeFromEnquiry(index)}>×</button></div>)}
                </div>
                <div className="enquiry-footer"><p>Prices and availability may change. We'll confirm the current price with you on WhatsApp.</p><a className="primary-btn" href={whatsappUrl} target="_blank" rel="noreferrer">Continue on WhatsApp →</a></div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default App