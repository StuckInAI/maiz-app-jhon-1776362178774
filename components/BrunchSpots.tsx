'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Heart } from 'lucide-react';
import { Restaurant } from '@/types';

const brunchSpots: Restaurant[] = [
  { id: 1, name: 'Fuoco', cuisine: 'European & Italian Cuisine', rating: 4.3, reviews: 284, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80', tag: 'Islamabad' },
  { id: 2, name: 'Bistro Noir', cuisine: 'Steak Restaurant', rating: 4.2, reviews: 196, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', tag: 'Islamabad', price: 'SALE' },
  { id: 3, name: 'Ginomente', cuisine: 'Multi-Cuisine Restaurant', rating: 4.0, reviews: 152, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', tag: 'Islamabad', price: 'SALE' },
  { id: 4, name: 'The Carnivore', cuisine: 'BBQ Restaurant', rating: 4.1, reviews: 203, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', tag: 'Islamabad' },
  { id: 5, name: 'Morning Bliss', cuisine: 'Breakfast & Brunch', rating: 4.5, reviews: 312, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80', tag: 'Islamabad' },
];

export default function BrunchSpots() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState<number[]>([]);
  const visibleCount = 4;

  const handlePrev = () => setCurrentIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => setCurrentIndex((prev) => Math.min(brunchSpots.length - visibleCount, prev + 1));

  const toggleLike = (id: number) => {
    setLiked((prev) => prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]);
  };

  const visible = brunchSpots.slice(currentIndex, currentIndex + visibleCount);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Brunch Spots</h2>
        <div className="flex items-center gap-2">
          <a href="#" className="text-primary text-sm font-medium hover:underline">View All</a>
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-1.5 rounded-full border border-gray-200 hover:bg-gray-100 disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= brunchSpots.length - visibleCount}
            className="p-1.5 rounded-full border border-gray-200 hover:bg-gray-100 disabled:opacity-40 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {visible.map((restaurant) => (
          <div key={restaurant.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
            <div className="relative">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button
                onClick={() => toggleLike(restaurant.id)}
                className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-sm hover:scale-110 transition-transform"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${liked.includes(restaurant.id) ? 'fill-primary text-primary' : 'text-gray-400'}`}
                />
              </button>
              {restaurant.price && (
                <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  {restaurant.price}
                </span>
              )}
              {restaurant.tag && (
                <span className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full">
                  {restaurant.tag}
                </span>
              )}
            </div>
            <div className="p-3">
              <h3 className="font-semibold text-gray-900 text-sm">{restaurant.name}</h3>
              <p className="text-gray-500 text-xs mt-0.5 truncate">{restaurant.cuisine}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium text-gray-700">{restaurant.rating}</span>
                <span className="text-xs text-gray-400">({restaurant.reviews})</span>
              </div>
              <div className="flex gap-2 mt-2.5">
                <button className="flex-1 bg-primary text-white text-xs py-1.5 rounded-full hover:bg-primary-dark transition-colors font-medium">
                  Order Now
                </button>
                <button className="flex-1 border border-primary text-primary text-xs py-1.5 rounded-full hover:bg-primary/5 transition-colors font-medium">
                  Reserve Table
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
