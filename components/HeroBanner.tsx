'use client';
import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

export default function HeroBanner() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div
      className="relative w-full h-64 md:h-80 bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80')`,
      }}
    >
      <div className="text-center text-white px-4 w-full max-w-2xl">
        <h1 className="text-2xl md:text-4xl font-bold mb-2 drop-shadow-md">
          Discover Restaurants. Order Food.
        </h1>
        <h1 className="text-2xl md:text-4xl font-bold mb-6 drop-shadow-md">
          Reserve Tables.
        </h1>
        <div className="flex items-center bg-white rounded-full shadow-lg overflow-hidden max-w-xl mx-auto">
          <div className="flex items-center px-3 border-r border-gray-200">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span className="text-xs text-gray-400 ml-1 hidden sm:block">Location</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            placeholder="Find Restaurants, Cuisines or Reserve Table Near You..."
            className="flex-1 py-2.5 px-3 text-sm text-gray-700 focus:outline-none"
          />
          <button className="bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-dark transition-colors">
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
