'use client';
import { ChevronRight } from 'lucide-react';

const deals = [
  {
    id: 1,
    title: 'Upto 40% off with categories',
    description: 'Dine at 100+ partner restaurants',
    bgColor: 'bg-blue-600',
    accent: 'bg-blue-700',
  },
  {
    id: 2,
    title: 'Exclusive discounts on every order',
    description: 'Valid for first time orders of Rs. 899',
    bgColor: 'bg-gray-800',
    accent: 'bg-red-600',
    badge: 'Rs is 899',
  },
  {
    id: 3,
    title: 'McOrion matches every order through maiz',
    description: 'Order now and double the savings',
    bgColor: 'bg-green-600',
    accent: 'bg-green-700',
  },
];

export default function DealsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="border-2 border-blue-500 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">Deals, Discounts & Partner Offers</h2>
          <a href="#" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
            View All <ChevronRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className={`${deal.bgColor} rounded-xl p-4 text-white relative overflow-hidden cursor-pointer hover:opacity-95 transition-opacity`}
            >
              <div className={`absolute -right-4 -bottom-4 w-24 h-24 ${deal.accent} rounded-full opacity-40`} />
              <div className="relative z-10">
                {deal.badge && (
                  <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                    {deal.badge}
                  </div>
                )}
                <h3 className="font-bold text-sm leading-snug mb-1">{deal.title}</h3>
                <p className="text-xs opacity-80">{deal.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
