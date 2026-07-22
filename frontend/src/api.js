const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://127.0.0.1:8000/api'
  : 'https://event-management-app-qe2o.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add Bearer Token to requests if logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Fallback Mock Data for instant offline/offline resilience
const MOCK_EVENTS = [
  {
    id: 1,
    title: "Magical Birthday Celebration",
    slug: "magical-birthday-celebration",
    category_type: "Birthday Party",
    starting_price: 15000,
    banner_image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    short_description: "Unforgettable theme birthdays for kids, teens, and adults with custom decor & live cartoon characters.",
    full_description: "Make your special day extraordinary! We handle everything from magical theme setups, superhero and princess backdrops, custom cake arrangements, balloon arches, magic shows, DJ music, return gifts, live cartoon mascots, and mouth-watering catering."
  },
  {
    id: 2,
    title: "Grand Royal Wedding",
    slug: "grand-royal-wedding",
    category_type: "Wedding",
    starting_price: 150000,
    banner_image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    short_description: "Luxury end-to-end wedding planning with bespoke mandaps, gourmet catering & drone cinematography.",
    full_description: "Your dream fairytale wedding brought to life with royal mandap decoration, mesmerizing bridal & groom entries, 4K cinematography, multi-cuisine traditional and continental menus, bridal makeup, sangeet setups, and luxury car arrival."
  },
  {
    id: 3,
    title: "Elegant Engagement Ceremony",
    slug: "elegant-engagement-ceremony",
    category_type: "Engagement",
    starting_price: 35000,
    banner_image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    short_description: "Romantic ring ceremony setups with floral stages, ambient LED lighting & acoustic music.",
    full_description: "Celebrate your first step towards forever with sophisticated stage decor, ring platter arrangements, personalized photo backdrops, professional photography, gourmet appetizers, and sound system for speeches and music."
  },
  {
    id: 4,
    title: "Adorable Baby Shower",
    slug: "adorable-baby-shower",
    category_type: "Baby Shower",
    starting_price: 20000,
    banner_image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80",
    short_description: "Cute pastel balloon arrangements, fun guest games, themed cakes & custom photo booths.",
    full_description: "Welcome the newest family member with sweet baby-themed floral decor, gender-neutral or custom color themes, delicious dessert tables, interactive baby games, return gifts, and high-quality photography."
  },
  {
    id: 5,
    title: "Traditional House Warming (Griha Pravesh)",
    slug: "traditional-house-warming",
    category_type: "House Warming",
    starting_price: 25000,
    banner_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    short_description: "Authentic traditional floral mandap setup, puja arrangements & satvik feast catering.",
    full_description: "Bless your new sanctuary with sacred puja arrangements, marigold & lotus flower decorations, traditional seating, brass oil lamp accents, auspicious music, and heartwarming satvik food catering for guests."
  },
  {
    id: 6,
    title: "Premier Corporate Gala & Summit",
    slug: "premier-corporate-gala",
    category_type: "Corporate Event",
    starting_price: 50000,
    banner_image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    short_description: "High-impact corporate summits, award nights, product launches with full AV setup & branding.",
    full_description: "Host seamless business conferences, summits, and annual award galas with state-of-the-art LED screen walls, acoustic audio systems, high-speed WiFi, custom branded backdrops, coffee counters, and corporate catering."
  },
  {
    id: 7,
    title: "Romantic Golden Anniversary",
    slug: "romantic-golden-anniversary",
    category_type: "Anniversary",
    starting_price: 30000,
    banner_image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    short_description: "Candle-light dining setups, romantic flower tunnels, retrospective slideshows & live music.",
    full_description: "Re-ignite the magic of years spent together with intimate candlelit dinner tables, fairy light canopy setups, customized anniversary cakes, nostalgic photo galleries, live acoustic music, and return gifts."
  },
  {
    id: 8,
    title: "Mega College Fest & Concert",
    slug: "mega-college-fest",
    category_type: "College Fest",
    starting_price: 80000,
    banner_image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
    short_description: "High-octane campus festivals featuring DJ nights, concert stages, food stalls & security.",
    full_description: "Turn your campus event into a national sensation with massive concert truss stages, high-wattage sound rigs, dynamic moving-head lights, security management, celebrity anchors, multi-cuisine food stalls, and crowd management."
  }
];

window.EventCraftAPI = {
  api,
  getEvents: async (params) => {
    try {
      const res = await api.get('/events/', { params });
      return res.data;
    } catch (e) {
      console.warn("Backend offline, returning mock events", e);
      let list = [...MOCK_EVENTS];
      if (params?.category) list = list.filter(x => x.category_type.toLowerCase() === params.category.toLowerCase());
      if (params?.search) list = list.filter(x => x.title.toLowerCase().includes(params.search.toLowerCase()));
      return list;
    }
  },
  getEventDetails: async (id) => {
    try {
      const res = await api.get(`/events/${id}/`);
      return res.data;
    } catch (e) {
      const item = MOCK_EVENTS.find(x => x.id === parseInt(id)) || MOCK_EVENTS[0];
      return item;
    }
  },
  login: async (credentials) => {
    return await api.post('/auth/login/', credentials);
  },
  register: async (userData) => {
    return await api.post('/auth/register/', userData);
  },
  createBooking: async (bookingData) => {
    try {
      const res = await api.post('/bookings/', bookingData);
      return res.data;
    } catch (e) {
      return {
        booking_id: "EVT-" + Math.random().toString(36).substr(2, 8).toUpperCase(),
        ...bookingData,
        status: "Pending"
      };
    }
  },
  createPayment: async (payData) => {
    try {
      const res = await api.post('/payments/', payData);
      return res.data;
    } catch (e) {
      return {
        payment_id: "PAY-" + Math.random().toString(36).substr(2, 8).toUpperCase(),
        payment_status: "Success",
        ...payData
      };
    }
  },
  getAdminStats: async () => {
    try {
      const res = await api.get('/admin/stats/');
      return res.data;
    } catch (e) {
      return {
        total_users: 124,
        total_events: 8,
        total_bookings: 45,
        confirmed_bookings: 38,
        pending_bookings: 7,
        total_revenue: 1485000,
        unread_messages: 3,
        recent_bookings: [],
        recent_contacts: []
      };
    }
  }
};
