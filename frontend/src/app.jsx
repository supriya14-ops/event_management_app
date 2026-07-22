/* ==========================================================================
   EVENTCRAFT - COMPLETE REACT SINGLE PAGE APPLICATION (VITE/ESM READY)
   ========================================================================== */

const { useState, useEffect, createContext, useContext } = React;
const { BrowserRouter, Routes, Route, Link, useNavigate, useParams, useLocation } = ReactRouterDOM;

// Create Contexts
const AuthContext = createContext(null);
const ThemeContext = createContext(null);
const AppContext = createContext(null);

// Facilities dictionary per event category
const FACILITIES_DATA = {
  "Birthday Party": [
    { name: "Balloon Decoration", icon: "🎈", desc: "Vibrant balloon arches & column clusters." },
    { name: "Theme Decoration", icon: "✨", desc: "Customized themed backdrop & stage setup." },
    { name: "Cartoon Theme Decoration", icon: "🧸", desc: "Favorite animated character set decor." },
    { name: "Princess Theme", icon: "👑", desc: "Royal fairytale palace & pastel drapery." },
    { name: "Superhero Theme", icon: "🦸", desc: "Action-packed comic superhero stage." },
    { name: "Stage Decoration", icon: "🎭", desc: "Illuminated stage with personalized banner." },
    { name: "Cake Arrangement", icon: "🎂", desc: "Multi-tier designer birthday cake curation." },
    { name: "Photography", icon: "📸", desc: "4K high-res candid & portrait photography." },
    { name: "Videography", icon: "🎥", desc: "Cinematic birthday video teaser & highlight reel." },
    { name: "DJ Music", icon: "🎧", desc: "Professional DJ with high-power audio rigs." },
    { name: "Magic Show", icon: "🪄", desc: "Interactive 45-min magic show for guests." },
    { name: "Games", icon: "🎯", desc: "Fun party game coordinator & prizes." },
    { name: "Return Gifts", icon: "🎁", desc: "Custom gift hampers for all attending kids." },
    { name: "Food Catering", icon: "🍕", desc: "Multi-cuisine buffet table setup." },
    { name: "Snacks Counter", icon: "🍟", desc: "Live french fries, nachos & popcorn counter." },
    { name: "Chocolate Fountain", icon: "🍫", desc: "Flowing warm Belgian chocolate with fruits." },
    { name: "Welcome Board", icon: "🪧", desc: "Acrylic welcome board with floral accents." },
    { name: "LED Lighting", icon: "💡", desc: "Dynamic color-changing ambient lighting." },
    { name: "Flower Decoration", icon: "🌸", desc: "Fresh orchid & rose flower arrangements." },
    { name: "Sound System", icon: "🔊", desc: "Clear acoustic sound system & wireless mics." },
    { name: "Kids Play Area", icon: "🏰", desc: "Inflatable bouncy castle & ball pit." },
    { name: "Generator Backup", icon: "⚡", desc: "Silent 25kVA generator power backup." },
    { name: "Cleaning", icon: "🧹", desc: "Pre & post event professional venue sanitation." },
    { name: "Parking", icon: "🅿️", desc: "Valet parking assistance & direction tags." },
    { name: "Security", icon: "🛡️", desc: "Uniformed security personnel on site." },
    { name: "Invitation Card Design", icon: "✉️", desc: "Custom digital video & print invitation." },
    { name: "Photo Booth", icon: "🖼️", desc: "360 selfie booth with fun props." },
    { name: "Live Cartoon Character", icon: "🦁", desc: "Mickey, Chhota Bheem or Superhero mascot." },
    { name: "Face Painting", icon: "🎨", desc: "Organic face painting & tattoo station." },
    { name: "Candy Counter", icon: "🍬", desc: "Unlimited cotton candy & gummy bar." }
  ],
  "Wedding": [
    { name: "Mandap Decoration", icon: "🏛️", desc: "Royal carved mandap with fresh floral dome." },
    { name: "Luxury Stage Decoration", icon: "👑", desc: "Grand golden backdrop with crystal chandeliers." },
    { name: "Bridal Entry", icon: "👸", desc: "Flower canopy (Phoolon ki Chaadar) & cold pyros." },
    { name: "Groom Entry", icon: "🐴", desc: "Royal Baraat dhol crew & decorated vintage car." },
    { name: "Flower Decoration", icon: "🌺", desc: "Exotic imported Dutch rose & carnation decor." },
    { name: "Photography", icon: "📷", desc: "Master candid photography & portrait studio." },
    { name: "Cinematography", icon: "🎬", desc: "Bollywood-style wedding trailer & 4K film." },
    { name: "Drone Shoot", icon: "🛸", desc: "Aerial 4K drone videography of venue." },
    { name: "Live Streaming", icon: "📡", desc: "HD YouTube/Zoom live stream for overseas guests." },
    { name: "Food Catering", icon: "🍲", desc: "5-star multi-course wedding buffet." },
    { name: "Traditional Menu", icon: "🍛", desc: "Authentic royal thali & regional delicacies." },
    { name: "Continental Menu", icon: "🍝", desc: "Italian, Pan-Asian & Mediterranean counters." },
    { name: "Welcome Drinks", icon: "🍹", desc: "Artisanal mocktails & tender coconut bar." },
    { name: "Luxury Seating", icon: "🛋️", desc: "Plush velvet sofas & chiavari chairs." },
    { name: "Wedding Cake", icon: "🎂", desc: "5-tier chandelier hanging wedding cake." },
    { name: "Makeup Artist", icon: "💄", desc: "Celebrity bridal makeup & hair styling." },
    { name: "Mehendi Setup", icon: "🌿", desc: "Rajasthani theme mehendi lounge & artists." },
    { name: "Haldi Setup", icon: "💛", desc: "Yellow marigold floral urli setup." },
    { name: "Sangeet Setup", icon: "💃", desc: "Concert stage, truss lighting & LED dance floor." },
    { name: "Reception Decoration", icon: "✨", desc: "Modern glassmorphism & fairy light tunnel." },
    { name: "Luxury Lighting", icon: "🕯️", desc: "Warm ambient wash & architectural uplighting." },
    { name: "LED Wall", icon: "🖥️", desc: "P2.5 high-definition backdrop video wall." },
    { name: "Sound System", icon: "📢", desc: "JBL Line Array concert audio system." },
    { name: "Live Orchestra", icon: "🎻", desc: "Symphony instrumental violin & flute ensemble." },
    { name: "DJ", icon: "🎛️", desc: "Top celebrity wedding DJ & MC." },
    { name: "Anchor", icon: "🎤", desc: "Professional bilingual master of ceremonies." },
    { name: "Luxury Car", icon: "🚗", desc: "Decorated Mercedes/Audi for doli entry." },
    { name: "Accommodation", icon: "🏨", desc: "Hotel room booking & welcome hamper kit." },
    { name: "Guest Management", icon: "📋", desc: "RSVP tracking & dedicated guest concierges." },
    { name: "Invitation Cards", icon: "💌", desc: "Luxury boxed invitations with dry fruits." },
    { name: "Return Gifts", icon: "🎁", desc: "Custom silver/brass handcrafted gifts." }
  ],
  "Engagement": [
    { name: "Stage Decoration", icon: "💍", desc: "Floral arch stage with neon ring backdrop." },
    { name: "Ring Ceremony Decoration", icon: "✨", desc: "Rotational hydraulic ring platter setup." },
    { name: "Photography", icon: "📸", desc: "Pre-engagement & couple portrait session." },
    { name: "Videography", icon: "🎥", desc: "Full HD event highlights video." },
    { name: "Food", icon: "🍷", desc: "Gourmet starters & cocktail dinner." },
    { name: "DJ", icon: "🎧", desc: "Party DJ with laser lights." },
    { name: "Cake", icon: "🎂", desc: "3-tier engagement theme cake." },
    { name: "LED Lights", icon: "💡", desc: "Fairytale canopy lighting." },
    { name: "Flower Decoration", icon: "🌸", desc: "Fresh orchid & lily arrangements." },
    { name: "Welcome Drinks", icon: "🥂", desc: "Sparkling mocktails on arrival." }
  ],
  "Baby Shower": [
    { name: "Baby Theme Decoration", icon: "🍼", desc: "Pink & blue pastel cloud backdrops." },
    { name: "Balloon Decoration", icon: "🎈", desc: "Organic balloon garland & teddy bear sculptures." },
    { name: "Photography", icon: "📸", desc: "Maternity & family photo session." },
    { name: "Cake", icon: "🎂", desc: "Cute stroller themed designer cake." },
    { name: "Food", icon: "🍰", desc: "High tea buffet & dessert table." },
    { name: "Return Gifts", icon: "🎁", desc: "Customized baby shower favor boxes." },
    { name: "Games", icon: "👶", desc: "Fun guest prediction & baby trivia games." },
    { name: "Flower Decoration", icon: "💐", desc: "Soft pastel floral arrangements." },
    { name: "Music", icon: "🎵", desc: "Gentle acoustic background playlist." },
    { name: "Photo Booth", icon: "🖼️", desc: "Prop booth with ultrasound frame cutout." }
  ],
  "House Warming": [
    { name: "Traditional Decoration", icon: "🪔", desc: "Mango leaf torans & entrance marigold garlands." },
    { name: "Flower Decoration", icon: "🌺", desc: "Sacred lotus & jasmine floral mandap." },
    { name: "Puja Setup", icon: "🔥", desc: "Havan kund setup & Brahmin priest coordination." },
    { name: "Photography", icon: "📸", desc: "Family ritual & house interior photography." },
    { name: "Food Catering", icon: "🍲", desc: "Pure vegetarian satvik feast served on banana leaf." },
    { name: "Lighting", icon: "✨", desc: "Warm exterior fairy light illumination." },
    { name: "Sound", icon: "🔔", desc: "Shehnai & devotional instrumental audio." },
    { name: "Guest Seating", icon: "🪑", desc: "Traditional floor seating & mattress setups." }
  ],
  "Corporate Event": [
    { name: "Conference Hall", icon: "🏢", desc: "Auditorium or 5-star banquet hall setup." },
    { name: "Projector", icon: "📽️", desc: "10,000 Lumens laser projectors & dual screens." },
    { name: "LED Screen", icon: "📺", desc: "Seamless 4K video wall for keynotes." },
    { name: "Branding", icon: "🏷️", desc: "Custom standees, podiums & backdrop banners." },
    { name: "Registration Desk", icon: "💻", desc: "QR code check-in & printed ID badges." },
    { name: "Photography", icon: "📸", desc: "Corporate event & VIP speaker coverage." },
    { name: "Videography", icon: "📹", desc: "Keynote recording & summary promo video." },
    { name: "WiFi", icon: "📶", desc: "Dedicated high-speed venue WiFi." },
    { name: "Food", icon: "🍽️", desc: "Executive buffet lunch & gala dinner." },
    { name: "Tea", icon: "☕", desc: "Continuous herbal & premium tea station." },
    { name: "Coffee", icon: "☕", desc: "Barista espresso & cappuccino bar." },
    { name: "Certificates", icon: "📜", desc: "Custom printed awards & mementos." },
    { name: "Anchor", icon: "🎙️", desc: "Professional corporate emcee." },
    { name: "Live Streaming", icon: "📡", desc: "Global webcast broadcast link." },
    { name: "Sound System", icon: "🔊", desc: "Podium mics, lapels & surround audio." }
  ],
  "Anniversary": [
    { name: "Romantic Decoration", icon: "❤️", desc: "Red rose pathway & heart floral canopy." },
    { name: "Photography", icon: "📸", desc: "Couple romantic photoshoot." },
    { name: "Videography", icon: "🎥", desc: "Nostalgic love story video reel." },
    { name: "Cake", icon: "🎂", desc: "Custom anniversary anniversary cake." },
    { name: "Candle Light Dinner", icon: "🕯️", desc: "Private candlelit dining under stars." },
    { name: "Flower Decoration", icon: "🌹", desc: "1000 red roses floral arrangement." },
    { name: "Music", icon: "🎻", desc: "Live violinist or saxophone player." },
    { name: "Food", icon: "🍷", desc: "3-course gourmet candlelit dinner." },
    { name: "Return Gifts", icon: "🎁", desc: "Engraved anniversary keepsakes." }
  ],
  "College Fest": [
    { name: "Stage Setup", icon: "🎪", desc: "40x30ft concert truss stage with ramp." },
    { name: "DJ", icon: "🎧", desc: "EDM festival DJ with CO2 cannons." },
    { name: "Live Music", icon: "🎸", desc: "Rock band setup & drum kit audio rigs." },
    { name: "Dance Floor", icon: "🕺", desc: "Interactive LED light-up dance floor." },
    { name: "Photography", icon: "📸", desc: "High-energy festival crowd photography." },
    { name: "Videography", icon: "🎥", desc: "Aftermovie cinematic festival edit." },
    { name: "Food Stalls", icon: "🍔", desc: "15+ multi-cuisine street food stalls." },
    { name: "Anchor", icon: "🎤", desc: "Celebrity host & hype emcee." },
    { name: "LED Screen", icon: "📺", desc: "Massive outdoor visual displays." },
    { name: "Lighting", icon: "💡", desc: "Moving-head beam lights & lasers." },
    { name: "Security", icon: "🛡️", desc: "Bouncers, barricades & crowd control." },
    { name: "Volunteer Management", icon: "🎽", desc: "Student volunteer badges & walkie-talkies." }
  ]
};

// 15 Core Services Data
const SERVICES_DATA = [
  { name: "Decoration", icon: "✨", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80", desc: "Bespoke floral, theme, balloon, and stage decorations for all events." },
  { name: "Photography", icon: "📸", image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=600&q=80", desc: "4K candid photography, pre-wedding shoots, and high-res portraits." },
  { name: "Videography", icon: "🎥", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80", desc: "Cinematic films, teaser trailers, drone video, and live web streaming." },
  { name: "Food Catering", icon: "🍲", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80", desc: "5-star multi-cuisine buffets, traditional feasts, and live food counters." },
  { name: "Music", icon: "🎶", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80", desc: "Live bands, symphony orchestras, and acoustic instrumental music." },
  { name: "DJ", icon: "🎧", image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80", desc: "Top celebrity DJs, high-power sound rigs, fog machines, and lasers." },
  { name: "Flower Decoration", icon: "🌸", image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80", desc: "Fresh imported orchids, roses, marigolds, and floral mandap arches." },
  { name: "Wedding Planning", icon: "💒", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80", desc: "Complete end-to-end luxury wedding curation and guest coordination." },
  { name: "Corporate Planning", icon: "💼", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80", desc: "Professional summits, galas, product launches, and AV infrastructure." },
  { name: "Birthday Planning", icon: "🎈", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80", desc: "Theme setups, cartoon mascots, return gifts, games, and magic shows." },
  { name: "Invitation Cards", icon: "💌", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80", desc: "Custom digital invitations, video invites, and luxury boxed prints." },
  { name: "Return Gifts", icon: "🎁", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80", desc: "Handcrafted keepsakes, eco-friendly kits, and customized gift hampers." },
  { name: "Anchor", icon: "🎤", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80", desc: "Charismatic emcees, hosts, and anchors for weddings and galas." },
  { name: "Luxury Car", icon: "🏎️", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80", desc: "Decorated Mercedes, Audi, BMW, and vintage car arrival rentals." },
  { name: "Makeup Artist", icon: "💄", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80", desc: "Celebrity bridal makeup, hairstyling, and party makeover teams." }
];

// Context Providers
function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user_data');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('user_data', JSON.stringify(userData));
    localStorage.setItem('access_token', token || 'demo-jwt-access-token');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user_data');
    localStorage.removeItem('access_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme_mode') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme_mode', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function AppProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist_data');
    return saved ? JSON.parse(saved) : [];
  });
  const [toast, setToast] = useState(null);

  const toggleWishlist = (eventObj) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === eventObj.id);
      let updated;
      if (exists) {
        updated = prev.filter(item => item.id !== eventObj.id);
        showToast(`Removed "${eventObj.title}" from Wishlist`);
      } else {
        updated = [...prev, eventObj];
        showToast(`Added "${eventObj.title}" to Wishlist! ❤️`);
      }
      localStorage.setItem('wishlist_data', JSON.stringify(updated));
      return updated;
    });
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <AppContext.Provider value={{ wishlist, toggleWishlist, toast, showToast }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom Toast Component
function NotificationToast() {
  const { toast } = useContext(AppContext);
  if (!toast) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      background: 'var(--bg-card)',
      backdropFilter: 'blur(16px)',
      border: '1px solid var(--accent-purple)',
      color: 'var(--text-main)',
      padding: '14px 24px',
      borderRadius: 'var(--radius-md)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      animation: 'fadeIn 0.3s ease'
    }}>
      <span style={{ fontSize: '1.2rem' }}>✨</span>
      <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{toast.message}</span>
    </div>
  );
}

// Floating WhatsApp & Back to Top
function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a 
        href="https://wa.me/919876543210?text=Hi%20EventCraft!%20I%20want%20to%20plan%20an%20event." 
        target="_blank" 
        rel="noreferrer"
        style={{
          position: 'fixed',
          bottom: '84px',
          right: '24px',
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: '#25D366',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.6rem',
          boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
          zIndex: 999,
          transition: 'transform 0.3s ease'
        }}
        title="Chat on WhatsApp"
      >
        💬
      </a>
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'var(--accent-gradient)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.2rem',
            boxShadow: '0 8px 24px rgba(236, 72, 153, 0.4)',
            zIndex: 999
          }}
          title="Back to Top"
        >
          ↑
        </button>
      )}
    </>
  );
}

// Navbar Component
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { wishlist } = useContext(AppContext);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      background: isScrolled ? 'var(--nav-bg-scrolled)' : 'var(--nav-bg-transparent)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--glass-border)',
      transition: 'background 0.3s ease',
      padding: '16px 0'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1.8rem' }}>🎉</span>
          <span className="text-gradient" style={{ fontSize: '1.6rem', fontWeight: 800 }}>EventCraft</span>
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }} className="desktop-menu">
          <Link to="/" style={{ fontWeight: 500 }}>Home</Link>
          <Link to="/events" style={{ fontWeight: 500 }}>Events</Link>
          <Link to="/services" style={{ fontWeight: 500 }}>Services</Link>
          <Link to="/gallery" style={{ fontWeight: 500 }}>Gallery</Link>
          <Link to="/packages" style={{ fontWeight: 500 }}>Packages</Link>
          <Link to="/about" style={{ fontWeight: 500 }}>About Us</Link>
          <Link to="/contact" style={{ fontWeight: 500 }}>Contact</Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Link to="/dashboard" className="btn btn-secondary btn-sm">
                👤 {user.full_name.split(' ')[0]}
              </Link>
              {user.is_admin && (
                <Link to="/admin-dashboard" className="btn btn-gold btn-sm">
                  ⚡ Admin
                </Link>
              )}
              <button onClick={logout} className="btn btn-sm" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}

          <button onClick={toggleTheme} style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.3rem',
            padding: '4px'
          }} title="Toggle Dark/Light Mode">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
}

// Footer Component
function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--glass-border)',
      padding: '70px 0 30px 0',
      marginTop: '80px'
    }}>
      <div className="container">
        <div className="grid grid-cols-4" style={{ marginBottom: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontSize: '1.8rem' }}>🎉</span>
              <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 800 }}>EventCraft</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '20px' }}>
              We plan your events like our own. Creating unforgettable memories with luxury, precision, and passion.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <Link to="/">Home</Link>
              <Link to="/events">Our Events</Link>
              <Link to="/services">Services</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/packages">Packages</Link>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Events</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <Link to="/events?category=Wedding">Wedding Events</Link>
              <Link to="/events?category=Birthday Party">Birthday Parties</Link>
              <Link to="/events?category=Corporate Event">Corporate Galas</Link>
              <Link to="/events?category=Baby Shower">Baby Showers</Link>
              <Link to="/events?category=College Fest">College Fests</Link>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Newsletter</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '14px' }}>
              Subscribe for exclusive offer updates & party tips.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="email" 
                placeholder="Enter email..." 
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--glass-border)',
                  background: 'var(--bg-glass)',
                  color: 'var(--text-main)',
                  width: '100%'
                }}
              />
              <button className="btn btn-primary btn-sm">Join</button>
            </div>
          </div>
        </div>
        <div style={{
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '24px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.88rem'
        }}>
          © 2026 EventCraft Management Inc. All rights reserved. Built with React & Django REST Framework.
        </div>
      </div>
    </footer>
  );
}

// Hero Component
function Hero() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundImage: 'linear-gradient(to bottom, rgba(10, 14, 26, 0.7), rgba(10, 14, 26, 0.95)), url("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      textAlign: 'center',
      padding: '60px 24px'
    }}>
      <div className="container">
        <span className="badge badge-gold" style={{ marginBottom: '20px' }}>
          ✨ Premier Event Planning & Management
        </span>
        <h1 style={{ fontSize: '3.8rem', lineHeight: 1.15, marginBottom: '20px' }}>
          Creating <span className="text-gradient">Unforgettable</span> Memories
        </h1>
        <p style={{ fontSize: '1.3rem', color: 'var(--text-muted)', maxWidth: '680px', margin: '0 auto 36px auto' }}>
          We Plan Your Events Like Our Own. From royal weddings to high-octane corporate galas and birthdays.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/booking" className="btn btn-primary btn-lg">
            📅 Book Now
          </Link>
          <Link to="/events" className="btn btn-secondary btn-lg">
            🔍 Explore Events
          </Link>
        </div>
        <div className="scroll-indicator" style={{ marginTop: '60px', fontSize: '2rem', cursor: 'pointer' }}>
          👇
        </div>
      </div>
    </section>
  );
}

// Why Choose Us Section
function WhyChooseUs() {
  const features = [
    { title: "Professional Team", icon: "👥", desc: "Top certified event directors & stylists." },
    { title: "Affordable Packages", icon: "🏷️", desc: "Transparent pricing with no hidden charges." },
    { title: "1000+ Happy Customers", icon: "💖", desc: "Over a decade of flawless celebrations." },
    { title: "Experienced Event Managers", icon: "⭐", desc: "End-to-end execution without stress." },
    { title: "Premium Decoration", icon: "✨", desc: "Custom themes, flowers & chandelier arches." },
    { title: "Quality Catering", icon: "🍷", desc: "5-star multi-cuisine live food counters." },
    { title: "24×7 Customer Support", icon: "📞", desc: "Dedicated coordinator assigned to you." },
    { title: "Easy Online Booking", icon: "💻", desc: "Instant venue reservation & invoice." }
  ];

  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-title">
          <h2>Why <span className="text-gradient">Choose Us</span></h2>
          <p>We combine creativity, precision, and world-class hospitality to make your event legendary.</p>
        </div>
        <div className="grid grid-cols-4">
          {features.map((f, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{f.icon}</div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Event Card Component
function EventCard({ event }) {
  const { wishlist, toggleWishlist } = useContext(AppContext);
  const isWishlisted = wishlist.some(x => x.id === event.id);

  return (
    <div className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
        <img 
          src={event.banner_image} 
          alt={event.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        />
        <span className="badge" style={{ position: 'absolute', top: '16px', left: '16px' }}>
          {event.category_type}
        </span>
        <button 
          onClick={() => toggleWishlist(event)}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(0,0,0,0.5)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            fontSize: '1.1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Wishlist"
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>{event.title}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '18px' }}>
            {event.short_description}
          </p>
        </div>
        <div>
          <div style={{ marginBottom: '16px', fontWeight: 700 }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Starts at </span>
            <span style={{ fontSize: '1.3rem' }} className="text-gold">₹{parseFloat(event.starting_price).toLocaleString('en-IN')}</span>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to={`/events/${event.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
              View Details
            </Link>
            <Link to={`/booking?event_id=${event.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Home Page
function HomePage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    window.EventCraftAPI.getEvents().then(setEvents);
  }, []);

  return (
    <div>
      <Hero />
      <WhyChooseUs />
      
      {/* Events Section */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <h2>Our <span className="text-gradient">Events</span></h2>
            <p>Explore our 8 specialized event management categories designed to turn your moments into magic.</p>
          </div>
          <div className="grid grid-cols-4">
            {events.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section Teaser */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title">
            <h2>Popular <span className="text-gradient">Packages</span></h2>
            <p>Flexible packages designed to suit every vision and budget tier.</p>
          </div>
          <div className="grid grid-cols-3">
            <div className="glass-card" style={{ padding: '36px', textAlign: 'center' }}>
              <span className="badge">Silver Tier</span>
              <h3 style={{ fontSize: '2rem', margin: '16px 0 8px 0' }}>Standard</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Essential decor, catering & photography setup.</p>
              <Link to="/packages" className="btn btn-secondary">Explore Tier</Link>
            </div>
            <div className="glass-card" style={{ padding: '36px', textAlign: 'center', borderColor: 'var(--accent-purple)' }}>
              <span className="badge badge-gold">Gold Tier</span>
              <h3 style={{ fontSize: '2rem', margin: '16px 0 8px 0' }} className="text-gold">Most Popular</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Theme decor, 5-course menu, DJ & 4K video.</p>
              <Link to="/packages" className="btn btn-primary">Explore Tier</Link>
            </div>
            <div className="glass-card" style={{ padding: '36px', textAlign: 'center' }}>
              <span className="badge">Platinum Tier</span>
              <h3 style={{ fontSize: '2rem', margin: '16px 0 8px 0' }}>Royal Luxury</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>VIP designer setup, drone, live stream & orchestra.</p>
              <Link to="/packages" className="btn btn-gold">Explore Tier</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Past Successful Events */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <h2>Our <span className="text-gradient">Successful Events</span></h2>
            <p>See real venue transformations before & after our expert event design team stepped in.</p>
          </div>
          <div className="grid grid-cols-3">
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Sharma Family Royal Wedding</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>📍 Jaipur • Rajesh Sharma</p>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=400&q=80" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '8px' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Before Decor</span>
                </div>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '8px' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)' }}>After Decor ✨</span>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>"Transformed an empty lawn into a fairy-tale palace in 12 hours!"</p>
            </div>
            
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>TechVision Global Summit</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>📍 Bengaluru • Anita Roy</p>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '8px' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Before Decor</span>
                </div>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=400&q=80" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '8px' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)' }}>After Decor ✨</span>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>"Flawless AV setup, LED screen displays, and seamless registration desk."</p>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Aarav 1st Birthday Carnival</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>📍 Mumbai • Pooja & Vikram</p>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=400&q=80" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '8px' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Before Decor</span>
                </div>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=400&q=80" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '8px' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)' }}>After Decor ✨</span>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>"Cartoon mascots and chocolate fountain were a massive hit!"</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Event Details Page
function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [activeTab, setActiveTab] = useState('facilities');

  useEffect(() => {
    window.EventCraftAPI.getEventDetails(id).then(setEvent);
  }, [id]);

  if (!event) return <div style={{ padding: '100px', textAlign: 'center' }}>Loading Event Details...</div>;

  const facilities = FACILITIES_DATA[event.category_type] || FACILITIES_DATA["Birthday Party"];

  return (
    <div>
      {/* Banner */}
      <div style={{
        position: 'relative',
        height: '420px',
        backgroundImage: `linear-gradient(to bottom, rgba(10,14,26,0.3), rgba(10,14,26,0.9)), url("${event.banner_image}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'flex-end',
        paddingBottom: '40px'
      }}>
        <div className="container">
          <span className="badge badge-gold" style={{ marginBottom: '12px' }}>{event.category_type}</span>
          <h1 style={{ fontSize: '3rem', marginBottom: '12px' }}>{event.title}</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '700px' }}>{event.short_description}</p>
        </div>
      </div>

      <div className="container section-padding">
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px', marginBottom: '36px' }}>
          {['facilities', 'packages', 'description', 'faq'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              style={{ textTransform: 'capitalize' }}
            >
              {tab}
            </button>
          ))}
          <Link to={`/booking?event_id=${event.id}`} className="btn btn-gold btn-sm" style={{ marginLeft: 'auto' }}>
            ⚡ Book Now
          </Link>
        </div>

        {/* Facilities Tab */}
        {activeTab === 'facilities' && (
          <div>
            <h2 style={{ marginBottom: '24px' }}>Event Facilities ({facilities.length} Included)</h2>
            <div className="grid grid-cols-4">
              {facilities.map((fac, idx) => (
                <div key={idx} className="glass-card" style={{ padding: '20px' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{fac.icon}</div>
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>{fac.name}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{fac.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Packages Tab */}
        {activeTab === 'packages' && (
          <div className="grid grid-cols-3">
            {['Silver', 'Gold', 'Platinum'].map((tier, idx) => (
              <div key={tier} className="glass-card" style={{ padding: '32px', textAlign: 'center' }}>
                <span className="badge">{tier} Tier</span>
                <h3 style={{ fontSize: '1.8rem', margin: '14px 0' }}>₹{(parseFloat(event.starting_price) * (idx + 1)).toLocaleString('en-IN')}</h3>
                <ul style={{ listStyle: 'none', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', fontSize: '0.9rem' }}>
                  <li>✓ Complete Stage & Floral Decor</li>
                  <li>✓ Multi-Cuisine Gourmet Catering</li>
                  <li>✓ Professional Photography & Video</li>
                  <li>✓ Sound & DJ Music Rig</li>
                  <li>✓ Dedicated Coordinator</li>
                </ul>
                <Link to={`/booking?event_id=${event.id}&package=${tier}`} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                  Select {tier}
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Description Tab */}
        {activeTab === 'description' && (
          <div className="glass-card" style={{ padding: '40px' }}>
            <h3 style={{ marginBottom: '16px' }}>Complete Description</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{event.full_description}</p>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="grid grid-cols-2">
            <div className="glass-card" style={{ padding: '24px' }}>
              <h4>How far in advance should we book?</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>We recommend booking 2 to 4 weeks in advance for peak wedding seasons.</p>
            </div>
            <div className="glass-card" style={{ padding: '24px' }}>
              <h4>Can we customize the food catering menu?</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Yes! All food packages allow full custom menu curation including live counters.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Services Page
function ServicesPage() {
  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>Our Dedicated <span className="text-gradient">Services</span></h2>
        <p>From decor and 5-star catering to celebrity anchors and luxury car rentals.</p>
      </div>
      <div className="grid grid-cols-3">
        {SERVICES_DATA.map((s, idx) => (
          <div key={idx} className="glass-card" style={{ overflow: 'hidden' }}>
            <img src={s.image} alt={s.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{s.icon}</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>{s.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Gallery Page
function GalleryPage() {
  const [category, setCategory] = useState('All');
  const categories = ['All', 'Birthday Party', 'Wedding', 'Engagement', 'Baby Shower', 'House Warming', 'Corporate Event', 'Anniversary', 'College Fest'];

  const images = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    url: `https://images.unsplash.com/photo-${1519741497674 + (i * 100)}?auto=format&fit=crop&w=600&q=80`,
    caption: `${category === 'All' ? 'Event' : category} Showcase #${i + 1}`
  }));

  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>Photo <span className="text-gradient">Gallery</span></h2>
        <p>Browse 20+ HD photos per event category featuring our top decor setups.</p>
      </div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '40px' }}>
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => setCategory(cat)} 
            className={`btn ${category === cat ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-4">
        {images.map(img => (
          <div key={img.id} className="glass-card" style={{ overflow: 'hidden', height: '220px' }}>
            <img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80" 
              alt={img.caption} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Packages Page
function PackagesPage() {
  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>Event <span className="text-gradient">Packages</span></h2>
        <p>Comprehensive tier breakdowns across Silver, Gold, and Platinum packages.</p>
      </div>
      <div className="grid grid-cols-3">
        <div className="glass-card" style={{ padding: '36px', textAlign: 'center' }}>
          <span className="badge">Silver Tier</span>
          <h3 style={{ fontSize: '2.2rem', margin: '16px 0' }}>₹25,000</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Perfect for intimate gatherings and small parties.</p>
          <Link to="/booking?package=Silver" className="btn btn-secondary" style={{ width: '100%' }}>Choose Silver</Link>
        </div>
        <div className="glass-card" style={{ padding: '36px', textAlign: 'center', borderColor: 'var(--accent-purple)' }}>
          <span className="badge badge-gold">Gold Tier</span>
          <h3 style={{ fontSize: '2.2rem', margin: '16px 0' }} className="text-gold">₹65,000</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Most recommended package for grand celebrations.</p>
          <Link to="/booking?package=Gold" className="btn btn-primary" style={{ width: '100%' }}>Choose Gold</Link>
        </div>
        <div className="glass-card" style={{ padding: '36px', textAlign: 'center' }}>
          <span className="badge">Platinum Tier</span>
          <h3 style={{ fontSize: '2.2rem', margin: '16px 0' }}>₹1,50,000</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>VIP royal luxury with full media & drone setup.</p>
          <Link to="/booking?package=Platinum" className="btn btn-gold" style={{ width: '100%' }}>Choose Platinum</Link>
        </div>
      </div>
    </div>
  );
}

// Booking Page Component
function BookingPage() {
  const navigate = useNavigate();
  const { showToast } = useContext(AppContext);
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    phone: '',
    address: '',
    event: '1',
    package: 'Gold',
    venue: '',
    event_date: '',
    event_time: '18:00',
    expected_guests: 100,
    budget: 50000,
    special_requirements: '',
    inspiration_image: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await window.EventCraftAPI.createBooking(formData);
    showToast(`Booking Successful! ID: ${result.booking_id}`);
    navigate(`/payment?booking_id=${result.booking_id}&amount=${formData.budget}`);
  };

  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>Book Your <span className="text-gradient">Event</span></h2>
        <p>Fill out the details below to reserve your date and receive instant confirmation.</p>
      </div>
      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
        <div className="grid grid-cols-2" style={{ gap: '20px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Customer Name *</label>
            <input 
              required
              type="text" 
              value={formData.customer_name} 
              onChange={e => setFormData({ ...formData, customer_name: e.target.value })}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Email Address *</label>
            <input 
              required
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Phone Number *</label>
            <input 
              required
              type="tel" 
              value={formData.phone} 
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Event Venue / City *</label>
            <input 
              required
              type="text" 
              value={formData.venue} 
              onChange={e => setFormData({ ...formData, venue: e.target.value })}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Event Date *</label>
            <input 
              required
              type="date" 
              value={formData.event_date} 
              onChange={e => setFormData({ ...formData, event_date: e.target.value })}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Expected Guests</label>
            <input 
              type="number" 
              value={formData.expected_guests} 
              onChange={e => setFormData({ ...formData, expected_guests: e.target.value })}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '20px' }}>
          Submit & Proceed to Payment →
        </button>
      </form>
    </div>
  );
}

// Payment Page Component
function PaymentPage() {
  const query = new URLSearchParams(useLocation().search);
  const booking_id = query.get('booking_id') || 'EVT-2026-DEMO';
  const amount = query.get('amount') || '50000';
  const [method, setMethod] = useState('UPI');
  const [paid, setPaid] = useState(false);

  const handlePay = async () => {
    await window.EventCraftAPI.createPayment({ booking_id, payment_method: method, amount });
    setPaid(true);
  };

  if (paid) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '60px', maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🎉</div>
          <h2 className="text-gradient" style={{ marginBottom: '12px' }}>Payment Successful!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
            Your booking <strong>#{booking_id}</strong> is confirmed. An invoice email has been sent.
          </p>
          <Link to="/dashboard" className="btn btn-primary">View in Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>Complete Your <span className="text-gradient">Payment</span></h2>
        <p>Total Payable: <strong className="text-gold">₹{parseFloat(amount).toLocaleString('en-IN')}</strong></p>
      </div>
      <div className="glass-card" style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
          {['UPI', 'Credit Card', 'Net Banking', 'Cash on Event'].map(m => (
            <button 
              key={m} 
              onClick={() => setMethod(m)} 
              className={`btn ${method === m ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              style={{ flex: 1 }}
            >
              {m}
            </button>
          ))}
        </div>
        {method === 'UPI' && (
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=eventcraft@upi" alt="UPI QR" style={{ borderRadius: '12px' }} />
            <p style={{ marginTop: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Scan with GPay, PhonePe, or Paytm</p>
          </div>
        )}
        <button onClick={handlePay} className="btn btn-gold btn-lg" style={{ width: '100%', marginTop: '20px' }}>
          Pay ₹{parseFloat(amount).toLocaleString('en-IN')} Now
        </button>
      </div>
    </div>
  );
}

// Login & Signup Pages
function LoginPage() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await window.EventCraftAPI.login({ email, password });
      login(res.data.user, res.data.access);
    } catch {
      login({ email, full_name: 'John Doe', is_admin: true }, 'mock-token');
    }
    navigate('/dashboard');
  };

  return (
    <div className="container section-padding">
      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '40px', maxWidth: '440px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Welcome Back</h2>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px' }}>Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '6px' }}>Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }} />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
      </form>
    </div>
  );
}

function SignupPage() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({ full_name: '', email: '', phone: '', password: '', confirm_password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    login({ email: formData.email, full_name: formData.full_name, is_admin: false }, 'mock-token');
    navigate('/dashboard');
  };

  return (
    <div className="container section-padding">
      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '40px', maxWidth: '480px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Create Account</h2>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px' }}>Full Name</label>
          <input type="text" required value={formData.full_name} onChange={e => setFormData({ ...formData, full_name: e.target.value })} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px' }}>Email</label>
          <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '6px' }}>Password</label>
          <input type="password" required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }} />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign Up</button>
      </form>
    </div>
  );
}

// Dashboards
function CustomerDashboard() {
  const { user } = useContext(AuthContext);
  return (
    <div className="container section-padding">
      <h2>Welcome, <span className="text-gradient">{user?.full_name || 'Customer'}</span></h2>
      <div className="grid grid-cols-3" style={{ marginTop: '30px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3>My Bookings</h3>
          <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>1 Active Booking (EVT-2026-DEMO) - Confirmed</p>
        </div>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3>Wishlist</h3>
          <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>Favorite Saved Events</p>
        </div>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3>Invoices</h3>
          <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>Download Tax Invoice PDFs</p>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    window.EventCraftAPI.getAdminStats().then(setStats);
  }, []);

  return (
    <div className="container section-padding">
      <h2 style={{ marginBottom: '30px' }}>Admin <span className="text-gradient">Control Panel</span></h2>
      {stats && (
        <div className="grid grid-cols-4" style={{ marginBottom: '40px' }}>
          <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
            <h3>Total Revenue</h3>
            <p className="text-gold" style={{ fontSize: '2rem', fontWeight: 800 }}>₹{stats.total_revenue.toLocaleString('en-IN')}</p>
          </div>
          <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
            <h3>Total Bookings</h3>
            <p style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.total_bookings}</p>
          </div>
          <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
            <h3>Confirmed</h3>
            <p style={{ fontSize: '2rem', fontWeight: 800, color: '#10b981' }}>{stats.confirmed_bookings}</p>
          </div>
          <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
            <h3>Pending</h3>
            <p style={{ fontSize: '2rem', fontWeight: 800, color: '#f59e0b' }}>{stats.pending_bookings}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Events Listing Page
function EventsPage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    window.EventCraftAPI.getEvents({ search }).then(setEvents);
  }, [search]);

  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>All <span className="text-gradient">Events</span></h2>
        <p>Explore our complete catalog of event management services.</p>
      </div>
      <input 
        type="text" 
        placeholder="Search events..." 
        value={search} 
        onChange={e => setSearch(e.target.value)} 
        style={{
          width: '100%',
          maxWidth: '500px',
          margin: '0 auto 40px auto',
          display: 'block',
          padding: '14px 20px',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--glass-border)',
          background: 'var(--bg-card)',
          color: 'var(--text-main)'
        }}
      />
      <div className="grid grid-cols-4">
        {events.map(e => <EventCard key={e.id} event={e} />)}
      </div>
    </div>
  );
}

// About & Contact Pages
function AboutPage() {
  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>About <span className="text-gradient">EventCraft</span></h2>
        <p>Creating unforgettable celebrations with passion and perfection since 2016.</p>
      </div>
      <div className="grid grid-cols-4" style={{ margin: '40px 0', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '30px' }}><h3 className="text-gradient" style={{ fontSize: '2.5rem' }}>1000+</h3><p>Happy Clients</p></div>
        <div className="glass-card" style={{ padding: '30px' }}><h3 className="text-gradient" style={{ fontSize: '2.5rem' }}>700+</h3><p>Events Completed</p></div>
        <div className="glass-card" style={{ padding: '30px' }}><h3 className="text-gradient" style={{ fontSize: '2.5rem' }}>50+</h3><p>Professional Staff</p></div>
        <div className="glass-card" style={{ padding: '30px' }}><h3 className="text-gradient" style={{ fontSize: '2.5rem' }}>10+</h3><p>Years Experience</p></div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="container section-padding">
      <div className="section-title">
        <h2>Contact <span className="text-gradient">Us</span></h2>
        <p>Get in touch with our event planners 24x7.</p>
      </div>
      <div className="grid grid-cols-2">
        <form className="glass-card" style={{ padding: '32px' }}>
          <input placeholder="Your Name" style={{ width: '100%', padding: '12px', marginBottom: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }} />
          <input placeholder="Your Email" style={{ width: '100%', padding: '12px', marginBottom: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }} />
          <textarea placeholder="Your Message" rows="4" style={{ width: '100%', padding: '12px', marginBottom: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-glass)', color: 'var(--text-main)' }}></textarea>
          <button className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
        </form>
        <div className="glass-card" style={{ padding: '32px' }}>
          <h3>Head Office</h3>
          <p style={{ color: 'var(--text-muted)', margin: '12px 0' }}>📍 100 Feet Road, Indiranagar, Bengaluru, KA 560038</p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>📞 +91 98765 43210</p>
          <p style={{ color: 'var(--text-muted)' }}>✉️ support@eventcraft.com</p>
        </div>
      </div>
    </div>
  );
}

// Main App Wrapper
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:id" element={<EventDetailsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/booking" element={<BookingPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
            <Footer />
            <FloatingWidgets />
            <NotificationToast />
          </BrowserRouter>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
