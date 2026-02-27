export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg">AQUA LUXE</h1>
          <div className="flex gap-8 items-center">
            <a href="#" className="text-white font-medium hover:opacity-80 transition-opacity drop-shadow">Shop</a>
            <a href="#" className="text-white font-medium hover:opacity-80 transition-opacity drop-shadow">Collections</a>
            <a href="#" className="text-white font-medium hover:opacity-80 transition-opacity drop-shadow">About</a>
            <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-all">
              Cart (0)
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&q=80" 
          alt="Beach lifestyle"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h2 className="text-6xl md:text-7xl font-bold mb-6 drop-shadow-lg">Summer Collection 2024</h2>
          <p className="text-xl md:text-2xl mb-8 drop-shadow max-w-2xl mx-auto">
            Dive into luxury with our exclusive bikini designs
          </p>
          <button className="bg-white text-black px-10 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg">
            Shop Now
          </button>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-4 text-gray-900">Featured Collections</h3>
          <p className="text-center text-gray-600 mb-16 text-lg">Discover your perfect style</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <img 
                  src="https://images.unsplash.com/photo-1582639510494-c80b5de9f148?w=800&q=80"
                  alt="Classic Collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-2xl font-bold mb-2">Classic Elegance</h4>
                  <p className="text-sm opacity-90">Timeless designs</p>
                </div>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <img 
                  src="https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?w=800&q=80"
                  alt="Bold Collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-2xl font-bold mb-2">Bold & Vibrant</h4>
                  <p className="text-sm opacity-90">Make a statement</p>
                </div>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <img 
                  src="https://images.unsplash.com/photo-1559564484-e48bf5f6b6f3?w=800&q=80"
                  alt="Minimal Collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-2xl font-bold mb-2">Minimal Chic</h4>
                  <p className="text-sm opacity-90">Less is more</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">New Arrivals</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4] bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1583655159326-314d2a3a6f6f?w=600&q=80"
                  alt="Product 1"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h5 className="font-semibold text-gray-900 mb-1">Ocean Breeze Set</h5>
              <p className="text-gray-600">$89.00</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4] bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1591731604262-bbbf9ccdd6c5?w=600&q=80"
                  alt="Product 2"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h5 className="font-semibold text-gray-900 mb-1">Sunset Paradise</h5>
              <p className="text-gray-600">$95.00</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4] bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1564093497595-593b96d80180?w=600&q=80"
                  alt="Product 3"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h5 className="font-semibold text-gray-900 mb-1">Coral Dream</h5>
              <p className="text-gray-600">$85.00</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4] bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1595777216528-071e0127ccbf?w=600&q=80"
                  alt="Product 4"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h5 className="font-semibold text-gray-900 mb-1">Tropical Escape</h5>
              <p className="text-gray-600">$92.00</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="relative py-32 px-6 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80"
          alt="Beach paradise"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/40"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h3 className="text-5xl font-bold mb-6">Find Your Perfect Fit</h3>
          <p className="text-xl mb-8 opacity-95">
            Free shipping on orders over $100 • 30-day returns • Sustainable materials
          </p>
          <button className="bg-white text-blue-900 px-10 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg">
            Start Shopping
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h4 className="text-2xl font-bold mb-4">AQUA LUXE</h4>
            <p className="text-gray-400">Luxury swimwear for the modern woman</p>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Shop</h5>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Collections</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sale</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Support</h5>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Newsletter</h5>
            <p className="text-gray-400 mb-4">Get exclusive offers and updates</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-full bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>© 2024 Aqua Luxe. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
