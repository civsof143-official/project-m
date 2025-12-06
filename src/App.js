import React, { useState, useMemo } from 'react';
import { ShoppingCart, Search, Menu, X, MapPin, Clock, Phone, User, Heart, Package, Truck, Home, Wrench, Zap, Droplets, PaintBucket, Hammer, Shield } from 'lucide-react';
import Logo from './assets/materigo-logo.png';
import "./assets/styles/footer.css";

// Comprehensive product database with all construction materials A-Z
const productsDatabase = [
  // Cement & Concrete
  { id: 1, name: 'OPC 53 Grade Cement', category: 'Cement & Concrete', price: 420, unit: '50kg bag', image: '🏗️', stock: 500, brand: 'UltraTech', rating: 4.5 },
  { id: 2, name: 'PPC Cement', category: 'Cement & Concrete', price: 380, unit: '50kg bag', image: '🏗️', stock: 300, brand: 'ACC', rating: 4.3 },
  { id: 3, name: 'Ready Mix Concrete M20', category: 'Cement & Concrete', price: 5500, unit: 'per cubic meter', image: '🏗️', stock: 50, brand: 'RMC', rating: 4.6 },
  { id: 4, name: 'White Cement', category: 'Cement & Concrete', price: 650, unit: '40kg bag', image: '🏗️', stock: 150, brand: 'Birla', rating: 4.4 },

  // Bricks & Blocks
  { id: 5, name: 'Red Clay Bricks', category: 'Bricks & Blocks', price: 8, unit: 'per piece', image: '🧱', stock: 10000, brand: 'Local', rating: 4.2 },
  { id: 6, name: 'Fly Ash Bricks', category: 'Bricks & Blocks', price: 6.5, unit: 'per piece', image: '🧱', stock: 8000, brand: 'EcoBrick', rating: 4.4 },
  { id: 7, name: 'AAC Blocks', category: 'Bricks & Blocks', price: 65, unit: 'per block', image: '🧱', stock: 2000, brand: 'Siporex', rating: 4.7 },
  { id: 8, name: 'Concrete Blocks', category: 'Bricks & Blocks', price: 45, unit: 'per block', image: '🧱', stock: 3000, brand: 'BigBlock', rating: 4.3 },

  // Steel & Metal
  { id: 9, name: 'TMT Steel Bars 8mm', category: 'Steel & Metal', price: 68, unit: 'per kg', image: '⚙️', stock: 5000, brand: 'TATA', rating: 4.8 },
  { id: 10, name: 'TMT Steel Bars 12mm', category: 'Steel & Metal', price: 65, unit: 'per kg', image: '⚙️', stock: 4500, brand: 'TATA', rating: 4.8 },
  { id: 11, name: 'MS Angle 50x50mm', category: 'Steel & Metal', price: 55, unit: 'per kg', image: '⚙️', stock: 2000, brand: 'SAIL', rating: 4.5 },
  { id: 12, name: 'Stainless Steel Sheet', category: 'Steel & Metal', price: 280, unit: 'per kg', image: '⚙️', stock: 500, brand: 'Jindal', rating: 4.6 },
  { id: 13, name: 'GI Wire 8 Gauge', category: 'Steel & Metal', price: 72, unit: 'per kg', image: '⚙️', stock: 1000, brand: 'Tata Wiron', rating: 4.4 },

  // Sand & Aggregates
  { id: 14, name: 'River Sand', category: 'Sand & Aggregates', price: 45, unit: 'per cubic ft', image: '⛏️', stock: 1000, brand: 'Natural', rating: 4.0 },
  { id: 15, name: 'M-Sand (Manufactured)', category: 'Sand & Aggregates', price: 38, unit: 'per cubic ft', image: '⛏️', stock: 1500, brand: 'Robo', rating: 4.3 },
  { id: 16, name: '20mm Aggregates', category: 'Sand & Aggregates', price: 55, unit: 'per cubic ft', image: '⛏️', stock: 2000, brand: 'Crushed', rating: 4.2 },
  { id: 17, name: '40mm Aggregates', category: 'Sand & Aggregates', price: 52, unit: 'per cubic ft', image: '⛏️', stock: 2000, brand: 'Crushed', rating: 4.2 },

  // Tiles & Flooring
  { id: 18, name: 'Vitrified Floor Tiles 600x600mm', category: 'Tiles & Flooring', price: 45, unit: 'per sq ft', image: '🔲', stock: 5000, brand: 'Kajaria', rating: 4.6 },
  { id: 19, name: 'Ceramic Wall Tiles 300x450mm', category: 'Tiles & Flooring', price: 28, unit: 'per sq ft', image: '🔲', stock: 8000, brand: 'Somany', rating: 4.4 },
  { id: 20, name: 'Granite Flooring', category: 'Tiles & Flooring', price: 85, unit: 'per sq ft', image: '🔲', stock: 2000, brand: 'Imperial', rating: 4.7 },
  { id: 21, name: 'Marble Flooring', category: 'Tiles & Flooring', price: 120, unit: 'per sq ft', image: '🔲', stock: 1500, brand: 'Italian', rating: 4.8 },
  { id: 22, name: 'Wooden Laminate Flooring', category: 'Tiles & Flooring', price: 95, unit: 'per sq ft', image: '🔲', stock: 1000, brand: 'Pergo', rating: 4.5 },

  // Paints & Coating
  { id: 23, name: 'Exterior Emulsion Paint', category: 'Paints & Coating', price: 420, unit: '20L', image: '🎨', stock: 300, brand: 'Asian Paints', rating: 4.7 },
  { id: 24, name: 'Interior Emulsion Paint', category: 'Paints & Coating', price: 380, unit: '20L', image: '🎨', stock: 400, brand: 'Berger', rating: 4.6 },
  { id: 25, name: 'Enamel Paint', category: 'Paints & Coating', price: 280, unit: '4L', image: '🎨', stock: 250, brand: 'Nerolac', rating: 4.5 },
  { id: 26, name: 'Primer Paint', category: 'Paints & Coating', price: 320, unit: '20L', image: '🎨', stock: 200, brand: 'Asian Paints', rating: 4.4 },
  { id: 27, name: 'Wood Finish Polish', category: 'Paints & Coating', price: 450, unit: '4L', image: '🎨', stock: 150, brand: 'ICA', rating: 4.6 },

  // Plumbing Materials
  { id: 28, name: 'PVC Pipes 4 inch', category: 'Plumbing', price: 180, unit: '6m length', image: '🚰', stock: 800, brand: 'Supreme', rating: 4.5 },
  { id: 29, name: 'CPVC Pipes 3/4 inch', category: 'Plumbing', price: 85, unit: '3m length', image: '🚰', stock: 1000, brand: 'Ashirvad', rating: 4.6 },
  { id: 30, name: 'Kitchen Sink SS', category: 'Plumbing', price: 3500, unit: 'piece', image: '🚰', stock: 150, brand: 'Nirali', rating: 4.5 },
  { id: 31, name: 'Bathroom Faucet', category: 'Plumbing', price: 1800, unit: 'piece', image: '🚰', stock: 200, brand: 'Jaquar', rating: 4.7 },
  { id: 32, name: 'Water Tank 1000L', category: 'Plumbing', price: 8500, unit: 'piece', image: '🚰', stock: 50, brand: 'Sintex', rating: 4.6 },

  // Electrical Materials
  { id: 33, name: 'Electrical Wire 2.5 sq mm', category: 'Electrical', price: 32, unit: 'per meter', image: '⚡', stock: 5000, brand: 'Polycab', rating: 4.7 },
  { id: 34, name: 'MCB 32A Single Pole', category: 'Electrical', price: 180, unit: 'piece', image: '⚡', stock: 500, brand: 'Havells', rating: 4.6 },
  { id: 35, name: 'LED Panel Light 20W', category: 'Electrical', price: 450, unit: 'piece', image: '⚡', stock: 300, brand: 'Philips', rating: 4.5 },
  { id: 36, name: 'Modular Switch 6A', category: 'Electrical', price: 85, unit: 'piece', image: '⚡', stock: 1000, brand: 'Legrand', rating: 4.6 },
  { id: 37, name: 'Distribution Board 8 Way', category: 'Electrical', price: 1200, unit: 'piece', image: '⚡', stock: 100, brand: 'Siemens', rating: 4.7 },

  // Doors & Windows
  { id: 38, name: 'Wooden Door Frame', category: 'Doors & Windows', price: 8500, unit: 'piece', image: '🚪', stock: 80, brand: 'Greenply', rating: 4.5 },
  { id: 39, name: 'UPVC Window 4x3 ft', category: 'Doors & Windows', price: 6500, unit: 'piece', image: '🚪', stock: 100, brand: 'Fenesta', rating: 4.6 },
  { id: 40, name: 'Flush Door', category: 'Doors & Windows', price: 3500, unit: 'piece', image: '🚪', stock: 120, brand: 'Century', rating: 4.4 },
  { id: 41, name: 'Door Handles SS', category: 'Doors & Windows', price: 850, unit: 'set', image: '🚪', stock: 200, brand: 'Dorma', rating: 4.5 },

  // Roofing Materials
  { id: 42, name: 'Roofing Sheets Galvanized', category: 'Roofing', price: 280, unit: 'per sq ft', image: '🏠', stock: 500, brand: 'Tata', rating: 4.4 },
  { id: 43, name: 'Concrete Roof Tiles', category: 'Roofing', price: 45, unit: 'per piece', image: '🏠', stock: 2000, brand: 'Decra', rating: 4.5 },
  { id: 44, name: 'Waterproofing Membrane', category: 'Roofing', price: 180, unit: 'per sq ft', image: '🏠', stock: 300, brand: 'Sika', rating: 4.7 },
  { id: 45, name: 'False Ceiling Grid', category: 'Roofing', price: 85, unit: 'per sq ft', image: '🏠', stock: 400, brand: 'Armstrong', rating: 4.5 },

  // Hardware & Tools
  { id: 46, name: 'Power Drill Machine', category: 'Hardware & Tools', price: 3500, unit: 'piece', image: '🔧', stock: 50, brand: 'Bosch', rating: 4.8 },
  { id: 47, name: 'Angle Grinder', category: 'Hardware & Tools', price: 2800, unit: 'piece', image: '🔧', stock: 60, brand: 'Makita', rating: 4.7 },
  { id: 48, name: 'Spirit Level 24 inch', category: 'Hardware & Tools', price: 450, unit: 'piece', image: '🔧', stock: 150, brand: 'Stanley', rating: 4.5 },
  { id: 49, name: 'Measuring Tape 10m', category: 'Hardware & Tools', price: 280, unit: 'piece', image: '🔧', stock: 200, brand: 'Yamayo', rating: 4.4 },
  { id: 50, name: 'Safety Helmet', category: 'Hardware & Tools', price: 350, unit: 'piece', image: '🔧', stock: 300, brand: '3M', rating: 4.6 },

  // Adhesives & Sealants
  { id: 51, name: 'Tile Adhesive', category: 'Adhesives & Sealants', price: 280, unit: '20kg bag', image: '🧪', stock: 400, brand: 'MYK Laticrete', rating: 4.6 },
  { id: 52, name: 'Epoxy Adhesive', category: 'Adhesives & Sealants', price: 450, unit: '1kg', image: '🧪', stock: 200, brand: 'Pidilite', rating: 4.7 },
  { id: 53, name: 'Silicone Sealant', category: 'Adhesives & Sealants', price: 180, unit: '300ml', image: '🧪', stock: 300, brand: 'Dow Corning', rating: 4.5 },
  { id: 54, name: 'Wood Glue', category: 'Adhesives & Sealants', price: 220, unit: '500ml', image: '🧪', stock: 250, brand: 'Fevicol', rating: 4.6 },

  // Sanitary Ware
  { id: 55, name: 'Wall Hung Toilet', category: 'Sanitary Ware', price: 8500, unit: 'piece', image: '🚽', stock: 50, brand: 'Kohler', rating: 4.7 },
  { id: 56, name: 'Wash Basin Counter Top', category: 'Sanitary Ware', price: 4500, unit: 'piece', image: '🚽', stock: 80, brand: 'Hindware', rating: 4.5 },
  { id: 57, name: 'Shower Panel', category: 'Sanitary Ware', price: 12000, unit: 'piece', image: '🚽', stock: 30, brand: 'Grohe', rating: 4.8 },
  { id: 58, name: 'Bathroom Accessories Set', category: 'Sanitary Ware', price: 2500, unit: 'set', image: '🚽', stock: 100, brand: 'Jaquar', rating: 4.5 },

  // Insulation Materials
  { id: 59, name: 'Rockwool Insulation', category: 'Insulation', price: 85, unit: 'per sq ft', image: '🧊', stock: 500, brand: 'Rockwool', rating: 4.6 },
  { id: 60, name: 'Foam Board Insulation', category: 'Insulation', price: 95, unit: 'per sq ft', image: '🧊', stock: 400, brand: 'Dow', rating: 4.5 },
  { id: 61, name: 'Bubble Wrap Insulation', category: 'Insulation', price: 45, unit: 'per sq ft', image: '🧊', stock: 800, brand: 'Generic', rating: 4.2 },

  // Plywood & Boards
  { id: 62, name: 'Commercial Plywood 18mm', category: 'Plywood & Boards', price: 85, unit: 'per sq ft', image: '📋', stock: 300, brand: 'Century', rating: 4.5 },
  { id: 63, name: 'Marine Plywood 12mm', category: 'Plywood & Boards', price: 95, unit: 'per sq ft', image: '📋', stock: 200, brand: 'Greenply', rating: 4.7 },
  { id: 64, name: 'MDF Board 18mm', category: 'Plywood & Boards', price: 65, unit: 'per sq ft', image: '📋', stock: 400, brand: 'Action Tesa', rating: 4.4 },
  { id: 65, name: 'Gypsum Board 12mm', category: 'Plywood & Boards', price: 45, unit: 'per sq ft', image: '📋', stock: 600, brand: 'Saint-Gobain', rating: 4.6 },
];

const categories = [
  { name: 'All', icon: Home },
  { name: 'Cement & Concrete', icon: Package },
  { name: 'Bricks & Blocks', icon: Package },
  { name: 'Steel & Metal', icon: Wrench },
  { name: 'Sand & Aggregates', icon: Package },
  { name: 'Tiles & Flooring', icon: Package },
  { name: 'Paints & Coating', icon: PaintBucket },
  { name: 'Plumbing', icon: Droplets },
  { name: 'Electrical', icon: Zap },
  { name: 'Doors & Windows', icon: Home },
  { name: 'Roofing', icon: Home },
  { name: 'Hardware & Tools', icon: Hammer },
  { name: 'Adhesives & Sealants', icon: Package },
  { name: 'Sanitary Ware', icon: Droplets },
  { name: 'Insulation', icon: Shield },
  { name: 'Plywood & Boards', icon: Package },
];

const MateriGo = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  const filteredProducts = useMemo(() => {
    return productsDatabase.filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="text-white sticky top-0 z-50 shadow-lg" style={{ background: '#053e8c' }}>
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={() => setShowMenu(!showMenu)} className="lg:hidden">
                {showMenu ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex items-center space-x-2">
                {/* <Package size={32} className="font-bold" /> */}
                <div>
                  <div className="flex items-center">
                    <img
                      src={Logo}
                      alt="MateriGo"
                      className="h-10 w-auto"
                    />
                  </div>
                  {/* <p className="text-xs" style={{ color: '#b3d9ff' }}>20 Min Delivery</p> */}
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-2 bg-white/20 rounded-lg px-3 py-2">
              <MapPin size={16} />
              <span className="text-sm">Kurnool, AP</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-2 bg-white/20 rounded-lg px-3 py-2">
                <Clock size={16} />
                <span className="text-sm font-semibold">Delivery in 20 mins</span>
              </div>
              <button className="p-2 hover:bg-white/20 rounded-lg transition">
                <User size={24} />
              </button>
              <button
                onClick={() => setShowCart(!showCart)}
                className="relative p-2 hover:bg-white/20 rounded-lg transition"
              >
                <ShoppingCart size={24} />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold" style={{ backgroundColor: '#0f0550' }}>
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-3 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for construction materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2"
              style={{ borderColor: '#005eaa' }}
            />
          </div>
        </div>
      </header>

      {/* Info Banner */}
      <div className="text-white py-2" style={{ backgroundColor: '#0f0550' }}>
        <div className="container mx-auto px-4 flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <Truck size={16} />
            <span>Free Delivery on orders above ₹5000</span>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <Phone size={16} />
            <span>24/7 Customer Support</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white shadow-md sticky top-[120px] lg:top-[140px] z-40">
        <div className="container mx-auto px-4 py-3 overflow-x-auto">
          <div className="flex space-x-4 min-w-max">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition ${selectedCategory === cat.name
                    ? 'text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  style={selectedCategory === cat.name ? { backgroundColor: '#043e8c' } : {}}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="mb-4">
          <h2 className="text-2xl font-bold" style={{ color: '#0f0550' }}>
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
          </h2>
          <p className="text-gray-600">{filteredProducts.length} products available</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
              <div className="relative h-48 flex items-center justify-center" style={{ background: 'linear-gradient(to bottom right, #e6f2ff, #cce5ff)' }}>
                <span className="text-6xl">{product.image}</span>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:scale-110 transition"
                >
                  <Heart
                    size={20}
                    className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                  />
                </button>
                {product.stock < 100 && (
                  <div className="absolute top-2 left-2 text-white text-xs px-2 py-1 rounded" style={{ backgroundColor: '#0f0550' }}>
                    Low Stock
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="text-xs font-semibold mb-1" style={{ color: '#005eaa' }}>{product.brand}</div>
                <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">{product.name}</h3>
                <div className="flex items-center space-x-1 mb-2">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm text-gray-600">{product.rating}</span>
                </div>
                <div className="flex items-baseline space-x-2 mb-3">
                  <span className="text-2xl font-bold text-gray-800">₹{product.price}</span>
                  <span className="text-sm text-gray-500">/ {product.unit}</span>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full text-white font-semibold py-2 rounded-lg transition hover:opacity-90"
                  style={{ backgroundColor: '#043e8c' }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <Package size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No products found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setShowCart(false)}
          />
          <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="p-4 border-b sticky top-0 bg-white z-10" style={{ borderBottomColor: '#043e8c', borderBottomWidth: '3px' }}>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold" style={{ color: '#0f0550' }}>Your Cart ({cartItemsCount})</h2>
                <button onClick={() => setShowCart(false)}>
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="p-4">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3 border-b pb-4">
                        <div className="w-16 h-16 rounded-lg flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(to bottom right, #e6f2ff, #cce5ff)' }}>
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{item.name}</h4>
                          <p className="text-xs text-gray-500">{item.unit}</p>
                          <p className="font-bold" style={{ color: '#005eaa' }}>₹{item.price}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-gray-100 rounded-lg font-bold hover:bg-gray-200"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 text-white rounded-lg font-bold hover:opacity-90"
                            style={{ backgroundColor: '#043e8c' }}
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="hover:opacity-70"
                          style={{ color: '#0f0550' }}
                        >
                          <X size={20} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2 mb-4" style={{ borderTopColor: '#043e8c' }}>
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span className="font-semibold">₹{cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Delivery Fee</span>
                      <span className="font-semibold" style={{ color: '#0f0550' }}>FREE</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t pt-2">
                      <span>Total</span>
                      <span style={{ color: '#043e8c' }}>₹{cartTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-3 mb-4" style={{ backgroundColor: '#e6f2ff', borderColor: '#005eaa' }}>
                    <div className="flex items-center space-x-2" style={{ color: '#0f0550' }}>
                      <Clock size={16} />
                      <span className="text-sm font-semibold">Delivery in 20 minutes</span>
                    </div>
                  </div>

                  <button className="w-full text-white font-bold py-3 rounded-lg transition hover:opacity-90" style={{ backgroundColor: '#0f0550' }}>
                    Proceed to Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="footer-eifnuifn pt-5 pb-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-4 col-sm-12">
              <h5 className="underline-hover">Terms and Conditions</h5>
              <p>
                Our terms and conditions are{" "}
                <a href="#">available here</a>.
              </p>

              <h5 className="underline-hover">Refund Policies</h5>
              <p>
                Our refund policies are{" "}
                <a href="#">available here</a>.
              </p>

              <h5 className="underline-hover">Payment Policies</h5>
              <p>
                Our payment policies are{" "}
                <a href="#">available here</a>.
              </p>
            </div>

            <div className="col-md-4 col-sm-12">
              <div className="container">
                <h4 className="fw-bold text-primary">About</h4>
                <p className="fubuiweb sdgg">
                  MateriGo is a digital marketplace for
                  <br />
                  construction materials, renovation supplies, and more.
                </p>

                <div itemScope itemType="https://schema.org/Organization">
                  <span itemProp="name" className="fs-4 text-primary">
                    Address
                  </span>
                  <div
                    itemProp="address"
                    itemScope
                    itemType="https://schema.org/PostalAddress"
                    className="fubuiweb sdgg fs-6"
                  >
                    <span itemProp="streetAddress" className="fubuiweb">
                      CIVSOF143 software technologies Pvt Ltd
                    </span>
                    , <span itemProp="postalCode" className="fubuiweb">518122</span>
                    , <span itemProp="addressLocality" className="fubuiweb">Kurnool, India.</span>
                  </div>

                  <div style={{ marginTop: 6 }}>
                    Tel:{" "}
                    <span itemProp="telephone" className="fubuiweb">
                      +91 9963717544
                    </span>
                    <br />
                    Email:{" "}
                    <span itemProp="email" className="fubuiweb">
                      <a href="mailto:materigo.contact@gmail.com">materigo.contact@gmail.com</a>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-12">
              <div className="container-fluid">
                <div className="row text-center justify-content-center align-content-center align-items-center">
                  <div className="col-6">
                    {/* Founder block */}
                    {/* <img src=".assets/materigo-logo.png"
                      class="rounded-circle mb-2 founder_ img-fluid ms-auto me-auto"
                      alt="Founder 1"> </img> */}
                    <h6 className="fw-bold mb-1">Mr. ARC. SD Sunil</h6>
                    <p className="small text-muted">Founder</p>
                    <div className="d-flex justify-content-center gap-2 mb-2">
                      <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-dark">
                        <i className="fab fa-instagram"></i>
                      </a>
                      <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-danger">
                        <i className="fab fa-youtube"></i>
                      </a>
                      <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-info">
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a href="mailto:haripriya@civsof143.com" className="text-danger">
                        <i className="fas fa-envelope"></i>
                      </a>
                    </div>
                  </div>
                  {/* If you want co-founder block, uncomment / copy and edit here */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Second Footer block (large detailed footer) */}
      <footer className="footer" id="footer">
        <div className="container-fluid p-lg-5 p-md-4 p-sm-2 pb-lg-3 pb-md-3 bg-blue-gray-ft">
          <div className="ps-md-5 ps-sm-2 pe-md-5 pe-sm-2 border-bottom">
            <div className="row">
              <div className="col-sm-12 col-md-12 col-lg-5 border-end mb-4">
                <div className="row">
                  <div className="col-sm-12 col-md-6">
                    <div className="address">
                      <p className="oeurnuinin">Mail Us:</p>
                      <address className="uiaefug">
                        1-44, Chennampalle, OWK, Kurnool, Andhra Pradesh, India, 518122.
                      </address>
                    </div>

                    <div className="social_media mt-4">
                      <p className="oeurnuinin">Follow Us</p>
                      <ul className="list-unstyled d-flex">
                        <li className="uiaefug me-3">
                          <a href="https://www.facebook.com/materigo" target="_blank" rel="noreferrer">
                            <i className="bi bi-facebook" />
                          </a>
                        </li>
                        <li className="uiaefug me-3">
                          <a href="https://www.instagram.com/materigo" target="_blank" rel="noreferrer">
                            <i className="bi bi-instagram" />
                          </a>
                        </li>
                        <li className="uiaefug me-3">
                          <a href="https://www.linkedin.com/company/materigo" target="_blank" rel="noreferrer">
                            <i className="bi bi-linkedin" />
                          </a>
                        </li>
                        <li className="uiaefug me-3">
                          <a href="https://www.youtube.com/@materigo" target="_blank" rel="noreferrer">
                            <i className="bi bi-youtube" />
                          </a>
                        </li>
                        <li className="uiaefug me-3">
                          <a href="https://www.twitter.com/materigo" target="_blank" rel="noreferrer">
                            <i className="bi bi-twitter-x" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="col-sm-12 col-md-6">
                    <div className="address">
                      <p className="oeurnuinin">Registered Office</p>
                      <address className="uiaefug sss">
                        CIVSOF143 software technologies Pvt Ltd. <br />
                        1-44, Chennampalle, OWK, Kurnool, Andhra Pradesh, India, 518122. <br />
                        CIN: U62011AP2023PTC111770 <br />
                        GSTIN: 37AZPPL8723P1ZC <br />
                        Email: <a href="mailto:materigo.contact@gmail.com" className="uiaefug">materigo.contact@gmail.com</a> <br />
                        Phone: <a href="tel:+919963717544" className="uiaefug">+91 9963717544</a>
                      </address>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-sm-12 col-md-12 col-lg-7 ps-md-5 ps-sm-2">
                <div className="row">
                  <div className="col-sm-6 col-md-6 col-lg-4">
                    <p className="oeurnuinin">About</p>
                    <ul className="list-unstyled">
                      <li className="uiaefug"><a href="./contact.html">Contact Us</a></li>
                      <li className="uiaefug"><a href="./about.html">About Us</a></li>
                      <li className="uiaefug"><a href="./careers.html">careers</a></li>
                      <li className="uiaefug"><a href="#">MateriGo Stories</a></li>
                      <li className="uiaefug"><a href="#">Blog</a></li>
                      <li className="uiaefug"><a href="#">Corporate Information</a></li>
                    </ul>
                  </div>

                  <div className="col-sm-6 col-md-6 col-lg-4">
                    <p className="oeurnuinin">Consumer Policy</p>
                    <ul className="list-unstyled">
                      <li className="uiaefug"><a href="#">Cancellation & Returns</a></li>
                      <li className="uiaefug"><a href="#">Terms of Use</a></li>
                      <li className="uiaefug"><a href="#">Security</a></li>
                      <li className="uiaefug"><a href="#">Privacy</a></li>
                      <li className="uiaefug"><a href="#">Sitemap</a></li>
                      <li className="uiaefug"><a href="#">Grievance Redressal</a></li>
                    </ul>
                  </div>

                  <div className="col-sm-6 col-md-6 col-lg-4">
                    <p className="oeurnuinin">Help</p>
                    <ul className="list-unstyled">
                      <li className="uiaefug"><a href="#">Payments</a></li>
                      <li className="uiaefug"><a href="#">Shipping</a></li>
                      <li className="uiaefug"><a href="#">Cancellation & Returns</a></li>
                      <li className="uiaefug"><a href="#">FAQs</a></li>
                    </ul>
                  </div>

                </div>
              </div>

            </div>
          </div>

          <div className="ps-md-5 ps-sm-2 pe-md-5 pe-sm-2 pt-4">
            <div className="row">
              <div className="col-sm-12 col-md-6 col-lg-6">
                <p className="uiaefug">© 2023 MateriGo. All rights reserved.</p>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6 text-end">
                <p className="uiaefug">Version: 1.0.0</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* --- Replace footer ends here --- */}

    </div>
  );
};

export default MateriGo;