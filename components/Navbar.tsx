'use client';
import { useState } from 'react';
import { ShoppingCart, Bell, MapPin, Search, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="text-primary font-bold text-2xl">✕</span>
              <span className="text-gray-900 font-bold text-xl">maiz</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-3 flex items-center">
                <MapPin className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Find Restaurants, Cuisines or Reserve Table Near You..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <button className="absolute inset-y-0 right-1 flex items-center px-3">
                <Search className="h-4 w-4 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-1 text-gray-600 hover:text-primary transition-colors">
              <ShoppingCart className="h-5 w-5" />
            </button>
            <button className="hidden md:flex items-center gap-1 text-gray-600 hover:text-primary transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <button className="hidden md:block bg-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors">
              Login
            </button>
            <button
              className="md:hidden text-gray-600"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 pt-2">
            <div className="relative w-full mb-3">
              <input
                type="text"
                placeholder="Find Restaurants..."
                className="w-full pl-4 pr-4 py-2 text-sm border border-gray-200 rounded-full bg-gray-50 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-gray-600">
                <ShoppingCart className="h-5 w-5" />
              </button>
              <button className="flex items-center gap-1 text-gray-600">
                <Bell className="h-5 w-5" />
              </button>
              <button className="bg-primary text-white px-5 py-2 rounded-full text-sm font-medium">
                Login
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
