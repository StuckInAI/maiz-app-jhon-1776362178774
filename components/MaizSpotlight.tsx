'use client';
import { SpotlightArticle } from '@/types';

const articles: SpotlightArticle[] = [
  {
    id: 1,
    category: 'Maiz Spotlight',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our wonderful guide to places you\'ll want to dine tonight — seriously, tonight.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  },
  {
    id: 2,
    category: 'Maiz Spotlight',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our guide to places you\'ll want to dine that are there to dine every night.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80',
  },
  {
    id: 3,
    category: 'Discover',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our wonderful guide to places you\'ll want to dine tonight — seriously tonight.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80',
  },
  {
    id: 4,
    category: 'Discover',
    title: 'Discover restaurants to love in Islamabad, All in One Place.',
    description: 'Our wonderful guide to places you\'ll want to dine tonight — seriously tonight.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80',
  },
];

export default function MaizSpotlight() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Maiz Spotlight</h2>
        <a href="#" className="text-primary text-sm font-medium hover:underline">View All</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Featured large article */}
        <div className="relative rounded-xl overflow-hidden cursor-pointer group h-64 md:h-auto">
          <img
            src={articles[0].image}
            alt={articles[0].title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <span className="text-xs font-semibold text-primary bg-white/90 px-2 py-0.5 rounded-full">
              {articles[0].category}
            </span>
            <h3 className="text-lg font-bold mt-2 leading-snug">{articles[0].title}</h3>
            <p className="text-sm opacity-80 mt-1">{articles[0].description}</p>
          </div>
        </div>

        {/* Small articles grid */}
        <div className="grid grid-cols-3 gap-3">
          {articles.slice(1).map((article) => (
            <div key={article.id} className="cursor-pointer group">
              <div className="relative rounded-xl overflow-hidden h-32 md:h-40">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="mt-2">
                <span className="text-xs font-medium text-primary">{article.category}</span>
                <h4 className="text-xs font-semibold text-gray-900 mt-0.5 leading-snug line-clamp-2">{article.title}</h4>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{article.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
