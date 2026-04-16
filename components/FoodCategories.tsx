'use client';
import { useState } from 'react';
import { Star, Heart, Flame, Award } from 'lucide-react';
import { FoodItem } from '@/types';

const goingOnTop: FoodItem[] = [
  { id: 1, name: 'The Garden Fork', restaurant: 'Islamabad', rating: 4.3, reviews: 195, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=80&q=80' },
  { id: 2, name: 'Urban Kitchen', restaurant: 'Islamabad', rating: 4.1, reviews: 142, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&q=80' },
  { id: 3, name: 'Urban Feast', restaurant: 'Islamabad', rating: 4.0, reviews: 118, image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=80&q=80' },
  { id: 4, name: 'Saffron Plate', restaurant: 'Islamabad', rating: 3.9, reviews: 97, image: 'https://images.unsplash.com/photo-1473093226555-0897a84b7b66?w=80&q=80' },
];

const hotOnMaiz: FoodItem[] = [
  { id: 5, name: 'Royal Bites', restaurant: 'Islamabad', rating: 4.5, reviews: 234, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&q=80' },
  { id: 6, name: 'Piri Piri & Pizza', restaurant: 'Islamabad', rating: 4.3, reviews: 189, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=80&q=80' },
  { id: 7, name: 'Smokehaus', restaurant: 'Islamabad', rating: 4.2, reviews: 165, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=80&q=80' },
  { id: 8, name: 'The Food District', restaurant: 'Islamabad', rating: 4.0, reviews: 143, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=80&q=80' },
];

const mostReviewed: FoodItem[] = [
  { id: 9, name: 'Kausar Grill', restaurant: 'Islamabad', rating: 4.7, reviews: 542, image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=80&q=80' },
  { id: 10, name: 'Spice Hut', restaurant: 'Islamabad', rating: 4.4, reviews: 423, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=80&q=80' },
  { id: 11, name: 'The Daily Grind', restaurant: 'Islamabad', rating: 4.3, reviews: 398, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80&q=80' },
  { id: 12, name: 'Colorado Cafe', restaurant: 'Islamabad', rating: 4.2, reviews: 356, image: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=80&q=80' },
];

function FoodListItem({ item, showLike }: { item: FoodItem; showLike: boolean }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 px-2 rounded-lg transition-colors">
      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
        <p className="text-xs text-gray-500">{item.restaurant}</p>
        <div className="flex items-center gap-1 mt-0.5">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium">{item.rating}</span>
          <span className="text-xs text-gray-400">({item.reviews})</span>
        </div>
      </div>
      {showLike && (
        <button onClick={() => setLiked(!liked)} className="flex-shrink-0">
          <Heart className={`h-4 w-4 ${liked ? 'fill-primary text-primary' : 'text-gray-300'}`} />
        </button>
      )}
    </div>
  );
}

export default function FoodCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Great food is closer than you think</h2>
        <p className="text-gray-500 text-sm mt-1">Explore delicious cafes and order from Top-rated restaurants.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Going On Top */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-orange-100 rounded-full p-1.5">
              <Flame className="h-4 w-4 text-orange-500" />
            </div>
            <h3 className="font-bold text-gray-900">Going On Top</h3>
          </div>
          {goingOnTop.map((item) => (
            <FoodListItem key={item.id} item={item} showLike={true} />
          ))}
          <button className="mt-3 w-full border border-primary text-primary text-xs py-2 rounded-full hover:bg-primary/5 transition-colors font-medium">
            View All
          </button>
        </div>

        {/* Hot On Maiz */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-red-100 rounded-full p-1.5">
              <Flame className="h-4 w-4 text-red-500" />
            </div>
            <h3 className="font-bold text-gray-900">Hot On Maiz</h3>
          </div>
          {hotOnMaiz.map((item) => (
            <FoodListItem key={item.id} item={item} showLike={true} />
          ))}
          <button className="mt-3 w-full border border-primary text-primary text-xs py-2 rounded-full hover:bg-primary/5 transition-colors font-medium">
            View All
          </button>
        </div>

        {/* Most Reviewed */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-yellow-100 rounded-full p-1.5">
              <Award className="h-4 w-4 text-yellow-500" />
            </div>
            <h3 className="font-bold text-gray-900">Most Reviewed</h3>
          </div>
          {mostReviewed.map((item) => (
            <FoodListItem key={item.id} item={item} showLike={true} />
          ))}
          <button className="mt-3 w-full border border-primary text-primary text-xs py-2 rounded-full hover:bg-primary/5 transition-colors font-medium">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
