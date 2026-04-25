import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Heart, Menu, X, Star, ArrowRight, Filter } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: "Ethereal Silk Dress",
    price: 890,
    originalPrice: 1200,
    image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg",
    category: "dresses",
    rating: 4.9,
    isNew: true,
    isSale: true
  },
  {
    id: 2,
    name: "Cashmere Coat",
    price: 1450,
    image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg",
    category: "outerwear",
    rating: 4.8,
    isNew: true
  },
  {
    id: 3,
    name: "Diamond Necklace",
    price: 2300,
    image: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg",
    category: "jewelry",
    rating: 5.0
  },
  {
    id: 4,
    name: "Leather Handbag",
    price: 750,
    originalPrice: 950,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
    category: "bags",
    rating: 4.7,
    isSale: true
  },
  {
    id: 5,
    name: "Silk Blouse",
    price: 420,
    image: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg",
    category: "tops",
    rating: 4.6
  },
  {
    id: 6,
    name: "Tailored Blazer",
    price: 980,
    image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg",
    category: "outerwear",
    rating: 4.9,
    isNew: true
  }
];

function App() {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [scrollY, setScrollY] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Fashion Ave, New York, NY 10001'
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (productId: number) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const viewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  const goToCheckout = () => {
    setCurrentPage('checkout');
    setIsCartOpen(false);
  };

  const goToAccount = () => {
    setCurrentPage('account');
  };

  const goHome = () => {
    setCurrentPage('home');
  };

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const categories = ['all', 'dresses', 'outerwear', 'jewelry', 'bags', 'tops'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['Black', 'White', 'Navy', 'Beige', 'Gray'];

  // Product Page Component
  const ProductPage = () => {
    if (!selectedProduct) return null;

    return (
      <div className="min-h-screen bg-black text-white pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-white/60 mb-8">
            <button onClick={goHome} className="hover:text-amber-300 transition-colors">Home</button>
            <span>/</span>
            <span className="text-white">{selectedProduct.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Product Images */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-96 lg:h-[600px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="relative overflow-hidden rounded-lg bg-white/10 aspect-square cursor-pointer hover:ring-2 hover:ring-amber-400 transition-all">
                    <img
                      src={selectedProduct.image}
                      alt={`${selectedProduct.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
                  {selectedProduct.name}
                </h1>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(selectedProduct.rating)
                            ? 'text-amber-400 fill-current'
                            : 'text-gray-400'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-white/60">({selectedProduct.rating}) • 127 reviews</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-8">
                  <span className="text-3xl font-bold text-amber-400">
                    ${selectedProduct.price}
                  </span>
                  {selectedProduct.originalPrice && (
                    <span className="text-xl text-white/50 line-through">
                      ${selectedProduct.originalPrice}
                    </span>
                  )}
                  {selectedProduct.isSale && (
                    <span className="px-3 py-1 bg-red-500 text-white text-sm font-medium rounded-full">
                      SALE
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-white/80 leading-relaxed">
                  Experience the epitome of luxury with this exquisite piece from our exclusive collection. 
                  Crafted with the finest materials and attention to detail, this item represents the perfect 
                  fusion of contemporary design and timeless elegance.
                </p>

                {/* Size Selection */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Size</h3>
                  <div className="flex flex-wrap gap-3">
                    {sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border rounded-lg transition-all ${
                          selectedSize === size
                            ? 'border-amber-400 bg-amber-400 text-black'
                            : 'border-white/30 text-white hover:border-amber-400'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Color</h3>
                  <div className="flex flex-wrap gap-3">
                    {colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 border rounded-lg transition-all ${
                          selectedColor === color
                            ? 'border-amber-400 bg-amber-400 text-black'
                            : 'border-white/30 text-white hover:border-amber-400'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Quantity</h3>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 border border-white/30 rounded-lg flex items-center justify-center hover:border-amber-400 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 border border-white/30 rounded-lg flex items-center justify-center hover:border-amber-400 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => addToCart(selectedProduct)}
                    className="flex-1 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>
                  <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-200 flex items-center justify-center space-x-2">
                    <Heart className="w-5 h-5" />
                    <span>Wishlist</span>
                  </button>
                </div>

                {/* Product Features */}
                <div className="space-y-4 pt-8 border-t border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span className="text-white/80">Premium materials and craftsmanship</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span className="text-white/80">Free worldwide shipping</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span className="text-white/80">30-day return policy</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span className="text-white/80">Lifetime warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Checkout Page Component
  const CheckoutPage = () => {
    const subtotal = cartItems.reduce((total, item) => total + item.price, 0);
    const shipping = 0; // Free shipping
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    return (
      <div className="min-h-screen bg-black text-white pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
              Checkout
            </h1>
            <div className="flex items-center space-x-2 text-white/60">
              <button onClick={goHome} className="hover:text-amber-300 transition-colors">Home</button>
              <span>/</span>
              <span className="text-white">Checkout</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Checkout Form */}
            <div className="space-y-8">
              {/* Shipping Information */}
              <div className="bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Enter last name"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Enter street address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">City</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Enter city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">ZIP Code</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Enter ZIP code"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Payment Information</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Card Number</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Expiry Date</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">CVV</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="123"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Enter cardholder name"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="space-y-8">
              <div className="bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8 sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                
                {/* Cart Items */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-white/60 text-sm">Size: M, Color: Black</p>
                      </div>
                      <div className="text-amber-300 font-semibold">${item.price}</div>
                    </div>
                  ))}
                </div>

                {/* Order Totals */}
                <div className="space-y-3 border-t border-white/10 pt-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-400">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold border-t border-white/10 pt-3">
                    <span>Total</span>
                    <span className="text-amber-400">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Place Order Button */}
                <button className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                  Place Order
                </button>

                {/* Security Features */}
                <div className="mt-6 space-y-2 text-sm text-white/60">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>SSL Encrypted Checkout</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>30-Day Money Back Guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Free Worldwide Shipping</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Account Page Component
  const AccountPage = () => {
    const orderHistory = [
      { id: '#LX001', date: '2025-01-15', status: 'Delivered', total: 890, items: 1 },
      { id: '#LX002', date: '2025-01-10', status: 'Shipped', total: 1450, items: 2 },
      { id: '#LX003', date: '2025-01-05', status: 'Processing', total: 2300, items: 1 },
    ];

    return (
      <div className="min-h-screen bg-black text-white pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
              My Account
            </h1>
            <div className="flex items-center space-x-2 text-white/60">
              <button onClick={goHome} className="hover:text-amber-300 transition-colors">Home</button>
              <span>/</span>
              <span className="text-white">Account</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Account Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-6 sticky top-24">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-black font-bold text-2xl mx-auto mb-4">
                    {userProfile.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-xl font-semibold">{userProfile.name}</h3>
                  <p className="text-white/60">{userProfile.email}</p>
                </div>
                
                <nav className="space-y-2">
                  <button className="w-full text-left px-4 py-3 bg-amber-400/20 text-amber-300 rounded-lg font-medium">
                    Profile & Orders
                  </button>
                  <button className="w-full text-left px-4 py-3 text-white/70 hover:bg-white/10 rounded-lg transition-colors">
                    Wishlist
                  </button>
                  <button className="w-full text-left px-4 py-3 text-white/70 hover:bg-white/10 rounded-lg transition-colors">
                    Addresses
                  </button>
                  <button className="w-full text-left px-4 py-3 text-white/70 hover:bg-white/10 rounded-lg transition-colors">
                    Payment Methods
                  </button>
                  <button className="w-full text-left px-4 py-3 text-white/70 hover:bg-white/10 rounded-lg transition-colors">
                    Settings
                  </button>
                </nav>
              </div>
            </div>

            {/* Account Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Profile Information */}
              <div className="bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={userProfile.name}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={userProfile.email}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      value={userProfile.phone}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <input
                      type="text"
                      value={userProfile.address}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                      readOnly
                    />
                  </div>
                </div>
                <button className="mt-6 px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                  Edit Profile
                </button>
              </div>

              {/* Order History */}
              <div className="bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Order History</h2>
                <div className="space-y-4">
                  {orderHistory.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-6 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                      <div className="flex items-center space-x-6">
                        <div>
                          <h3 className="font-semibold">{order.id}</h3>
                          <p className="text-white/60 text-sm">{order.date}</p>
                        </div>
                        <div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                            order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-amber-500/20 text-amber-400'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-amber-400">${order.total}</p>
                        <p className="text-white/60 text-sm">{order.items} item{order.items > 1 ? 's' : ''}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* VIP Status */}
              <div className="bg-gradient-to-r from-amber-400/20 to-amber-600/20 rounded-2xl p-8 border border-amber-400/30">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-amber-300">VIP Member</h2>
                    <p className="text-white/80">Exclusive benefits and early access</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-amber-400">$4,640</div>
                    <div className="text-white/60 text-sm">Total Spent</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-white/10 rounded-lg">
                    <div className="text-2xl font-bold text-amber-400">15%</div>
                    <div className="text-white/60 text-sm">VIP Discount</div>
                  </div>
                  <div className="text-center p-4 bg-white/10 rounded-lg">
                    <div className="text-2xl font-bold text-amber-400">Free</div>
                    <div className="text-white/60 text-sm">Express Shipping</div>
                  </div>
                  <div className="text-center p-4 bg-white/10 rounded-lg">
                    <div className="text-2xl font-bold text-amber-400">24/7</div>
                    <div className="text-white/60 text-sm">Priority Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render current page
  if (currentPage === 'product') {
    return <ProductPage />;
  }
  
  if (currentPage === 'checkout') {
    return <CheckoutPage />;
  }
  
  if (currentPage === 'account') {
    return <AccountPage />;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <button onClick={goHome} className="text-2xl font-bold bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
                LUXĒ
              </button>
              <div className="hidden md:flex space-x-6">
                <a href="#" className="hover:text-amber-300 transition-colors duration-200">Collection</a>
                <a href="#" className="hover:text-amber-300 transition-colors duration-200">Designer</a>
                <a href="#" className="hover:text-amber-300 transition-colors duration-200">About</a>
                <a href="#" className="hover:text-amber-300 transition-colors duration-200">Contact</a>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200">
                <Search className="w-5 h-5" />
              </button>
              <button 
                onClick={goToAccount}
                className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
              >
                <User className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200">
                <Heart className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200 relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-400 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8 text-2xl">
            <a href="#" className="hover:text-amber-300 transition-colors duration-200">Collection</a>
            <a href="#" className="hover:text-amber-300 transition-colors duration-200">Designer</a>
            <a href="#" className="hover:text-amber-300 transition-colors duration-200">About</a>
            <a href="#" className="hover:text-amber-300 transition-colors duration-200">Contact</a>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-96 bg-gray-900 shadow-2xl transform transition-transform duration-300">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Shopping Cart</h2>
                <button onClick={() => setIsCartOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <p className="text-gray-400">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 bg-white/5 p-4 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-amber-300">${item.price}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold">Total:</span>
                      <span className="text-xl font-bold text-amber-300">
                        ${cartItems.reduce((total, item) => total + item.price, 0)}
                      </span>
                    </div>
                    <button className="w-full bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                      Checkout
                    </button>
                    <button 
                      onClick={goToCheckout}
                      className="w-full bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div 
            className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-amber-400/20 to-transparent rounded-full blur-xl animate-float"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          />
          <div 
            className="absolute top-40 right-40 w-24 h-24 bg-gradient-to-r from-white/10 to-transparent rounded-full blur-lg animate-float-delayed"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          />
          <div 
            className="absolute bottom-40 left-60 w-40 h-40 bg-gradient-to-r from-amber-300/15 to-transparent rounded-full blur-2xl animate-pulse"
            style={{ transform: `translateY(${scrollY * 0.7}px)` }}
          />
        </div>

        {/* 3D Geometric Shapes */}
        <div className="absolute inset-0 perspective-1000">
          <div className="absolute top-1/4 left-1/4 animate-rotate-3d">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400/20 to-white/10 transform rotate-45 animate-pulse" />
          </div>
          <div className="absolute top-3/4 right-1/4 animate-rotate-3d-reverse">
            <div className="w-16 h-16 border-2 border-white/20 transform rotate-12 animate-bounce-slow" />
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full text-center">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="animate-fade-in-up">
              <h1 className="text-6xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent animate-gradient">
                LUXURY
              </h1>
              <h2 className="text-4xl lg:text-6xl font-light mb-8 text-white/90 animate-fade-in-up-delayed">
                Redefined
              </h2>
              <p className="text-xl lg:text-2xl text-white/70 mb-12 max-w-2xl mx-auto animate-fade-in-up-delayed-2">
                Experience the pinnacle of fashion with our exclusive collection of haute couture and luxury accessories
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up-delayed-3">
                <button className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold rounded-full hover:shadow-2xl hover:shadow-amber-400/25 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/50 transform hover:scale-105 transition-all duration-300">
                  Watch Story
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
              Curated Excellence
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Discover our handpicked selection of the world's finest fashion pieces
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-black'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="group bg-gradient-to-b from-white/5 to-white/10 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-amber-400/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Product Labels */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full">
                        NEW
                      </span>
                    )}
                    {product.isSale && (
                      <span className="px-3 py-1 bg-red-500 text-white text-sm font-medium rounded-full">
                        SALE
                      </span>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex flex-col gap-2">
                      <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                        <Heart className="w-5 h-5 text-white" />
                      </button>
                      <button 
                        onClick={() => addToCart(product)}
                        className="p-2 bg-amber-400 rounded-full hover:bg-amber-500 transition-colors"
                      >
                        <ShoppingBag className="w-5 h-5 text-black" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-amber-400 fill-current'
                            : 'text-gray-400'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-white/60">({product.rating})</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-amber-300 transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-amber-400">
                      <span onClick={() => viewProduct(products[4])}>Explore →</span>
                      </span>
                      {product.originalPrice && (
                        <span className="text-lg text-white/50 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <button 
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-medium rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      Add to Cart
                    </button>
                    <button 
                      onClick={() => viewProduct(product)}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition-all duration-200"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-amber-400/10 to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-40 left-20 w-48 h-48 bg-gradient-to-r from-white/5 to-transparent rounded-full blur-2xl animate-float" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="animate-fade-in-up">
                <h2 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent">
                  Our Legacy
                </h2>
                <p className="text-xl text-white/80 leading-relaxed mb-8">
                  For over three decades, LUXĒ has been at the forefront of haute couture, 
                  crafting exceptional pieces that transcend time and trends. Our commitment 
                  to artisanal excellence and innovative design has made us a beacon of 
                  luxury fashion worldwide.
                </p>
                <div className="grid grid-cols-3 gap-8 mb-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-400 mb-2">30+</div>
                    <div className="text-white/60 text-sm">Years of Excellence</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-400 mb-2">500+</div>
                    <div className="text-white/60 text-sm">Exclusive Pieces</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-400 mb-2">50+</div>
                    <div className="text-white/60 text-sm">Countries Served</div>
                  </div>
                </div>
                <button className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold rounded-full hover:shadow-2xl hover:shadow-amber-400/25 transform hover:scale-105 transition-all duration-300">
                  Discover Our Story
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-700">
                <img
                  src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg"
                  alt="Luxury Fashion Atelier"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl" />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-amber-400/20 to-white/10 rounded-full blur-xl animate-float" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-white/10 to-amber-400/20 rounded-full blur-2xl animate-float-delayed" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-black relative overflow-hidden">
        {/* 3D Background Elements */}
        <div className="absolute inset-0 perspective-1000">
          <div className="absolute top-1/4 left-10 animate-rotate-3d opacity-20">
            <div className="w-32 h-32 bg-gradient-to-br from-amber-400/30 to-white/10 transform rotate-45" />
          </div>
          <div className="absolute bottom-1/4 right-10 animate-rotate-3d-reverse opacity-20">
            <div className="w-24 h-24 border-2 border-white/20 transform rotate-12" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
              Signature Collections
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Explore our meticulously curated collections, each telling a unique story of elegance, 
              craftsmanship, and timeless sophistication
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Collection 1 */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:shadow-2xl hover:shadow-amber-400/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-4">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg"
                  alt="Evening Elegance Collection"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* 3D Floating Badge */}
                <div className="absolute top-6 right-6 transform group-hover:rotate-12 transition-transform duration-500">
                  <div className="bg-gradient-to-r from-amber-400 to-amber-600 text-black px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    NEW
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-300 transition-colors duration-300">
                  Evening Elegance
                </h3>
                <p className="text-white/70 mb-6 leading-relaxed">
                  Sophisticated evening wear that captures the essence of modern glamour 
                  with timeless appeal.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-semibold">From $890</span>
                  <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-300 transform hover:scale-105">
                    Explore →
                  </button>
                </div>
              </div>
            </div>

            {/* Collection 2 */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:shadow-2xl hover:shadow-amber-400/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-4">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg"
                  alt="Business Luxe Collection"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-6 right-6 transform group-hover:rotate-12 transition-transform duration-500">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    TRENDING
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-300 transition-colors duration-300">
                  Business Luxe
                </h3>
                <p className="text-white/70 mb-6 leading-relaxed">
                  Professional attire redefined with luxury fabrics and impeccable 
                  tailoring for the modern executive.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-semibold">From $1,200</span>
                  <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-300 transform hover:scale-105">
                    Explore →
                  </button>
                </div>
              </div>
            </div>

            {/* Collection 3 */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:shadow-2xl hover:shadow-amber-400/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-4">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg"
                  alt="Casual Couture Collection"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-6 right-6 transform group-hover:rotate-12 transition-transform duration-500">
                  <div className="bg-gradient-to-r from-purple-400 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    LIMITED
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-300 transition-colors duration-300">
                  Casual Couture
                </h3>
                <p className="text-white/70 mb-6 leading-relaxed">
                  Elevated everyday wear that seamlessly blends comfort with 
                  high-fashion aesthetics.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-semibold">From $650</span>
                  <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-300 transform hover:scale-105">
                    Explore →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
        {/* Animated Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-amber-400/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
              What Our Clients Say
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Discover why discerning fashion enthusiasts choose LUXĒ for their most important moments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="group bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8 hover:shadow-2xl hover:shadow-amber-400/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600" />
              
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg"
                  alt="Sarah Chen"
                  className="w-16 h-16 rounded-full object-cover mr-4 ring-2 ring-amber-400/50"
                />
                <div>
                  <h4 className="text-lg font-semibold text-white">Sarah Chen</h4>
                  <p className="text-amber-400 text-sm">Fashion Executive</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              
              <p className="text-white/80 leading-relaxed mb-6">
                "LUXĒ has completely transformed my wardrobe. Every piece is a masterpiece 
                that makes me feel confident and elegant. The attention to detail is unmatched."
              </p>
              
              <div className="text-amber-400 text-sm font-medium">
                Verified Purchase • Evening Elegance Collection
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="group bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8 hover:shadow-2xl hover:shadow-amber-400/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600" />
              
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg"
                  alt="Marcus Rodriguez"
                  className="w-16 h-16 rounded-full object-cover mr-4 ring-2 ring-amber-400/50"
                />
                <div>
                  <h4 className="text-lg font-semibold text-white">Marcus Rodriguez</h4>
                  <p className="text-amber-400 text-sm">Creative Director</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              
              <p className="text-white/80 leading-relaxed mb-6">
                "The craftsmanship is extraordinary. I've never owned clothing that fits so 
                perfectly and feels so luxurious. LUXĒ sets the standard for premium fashion."
              </p>
              
              <div className="text-amber-400 text-sm font-medium">
                Verified Purchase • Business Luxe Collection
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="group bg-gradient-to-b from-white/10 to-white/5 rounded-2xl p-8 hover:shadow-2xl hover:shadow-amber-400/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600" />
              
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg"
                  alt="Elena Volkov"
                  className="w-16 h-16 rounded-full object-cover mr-4 ring-2 ring-amber-400/50"
                />
                <div>
                  <h4 className="text-lg font-semibold text-white">Elena Volkov</h4>
                  <p className="text-amber-400 text-sm">Art Curator</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              
              <p className="text-white/80 leading-relaxed mb-6">
                "Each piece tells a story of elegance and sophistication. The quality is 
                exceptional, and the designs are timeless. LUXĒ is truly in a class of its own."
              </p>
              
              <div className="text-amber-400 text-sm font-medium">
                Verified Purchase • Casual Couture Collection
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-3xl font-bold text-amber-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                10K+
              </div>
              <div className="text-white/60 text-sm">Happy Customers</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-amber-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                4.9★
              </div>
              <div className="text-white/60 text-sm">Average Rating</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-amber-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                98%
              </div>
              <div className="text-white/60 text-sm">Satisfaction Rate</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-amber-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                24/7
              </div>
              <div className="text-white/60 text-sm">Premium Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent">
            Stay in Style
          </h2>
          <p className="text-xl text-white/70 mb-12">
            Subscribe to our newsletter for exclusive access to new collections and luxury fashion insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors duration-300"
            />
            <button className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-amber-300 bg-clip-text text-transparent mb-4">
                LUXĒ
              </h3>
              <p className="text-white/70 mb-6 max-w-md">
                Redefining luxury fashion with exceptional craftsmanship and timeless elegance.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <span className="text-sm">f</span>
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <span className="text-sm">t</span>
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <span className="text-sm">i</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2 text-white/70">
                <p className="hover:text-amber-300 cursor-pointer transition-colors">About Us</p>
                <p className="hover:text-amber-300 cursor-pointer transition-colors">Collections</p>
                <p className="hover:text-amber-300 cursor-pointer transition-colors">Size Guide</p>
                <p className="hover:text-amber-300 cursor-pointer transition-colors">Care Instructions</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Customer Service</h4>
              <div className="space-y-2 text-white/70">
                <p className="hover:text-amber-300 cursor-pointer transition-colors">Contact Us</p>
                <p className="hover:text-amber-300 cursor-pointer transition-colors">Shipping Info</p>
                <p className="hover:text-amber-300 cursor-pointer transition-colors">Returns</p>
                <p className="hover:text-amber-300 cursor-pointer transition-colors">FAQ</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/50">
            <p>&copy; 2025 LUXĒ. All rights reserved. | Developed By Ahmed Diaa</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;