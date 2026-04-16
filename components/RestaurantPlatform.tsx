export default function RestaurantPlatform() {
  return (
    <section className="bg-primary mx-4 md:mx-8 lg:mx-16 rounded-2xl my-8 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center">
        <div className="flex-1 p-8 md:p-12 text-white">
          <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-4">
            Restaurateurs! Discover<br />
            The World&apos;s Most<br />
            Complete Restaurant<br />
            Platform.
          </h2>
          <div className="flex gap-3 flex-wrap">
            <button className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-xl hover:bg-gray-900 transition-colors">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div>
                <div className="text-xs opacity-70">Download on the</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </button>
            <button className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-xl hover:bg-gray-900 transition-colors">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.3.17.64.22.99.14l12.12-6.99-2.54-2.54-10.57 9.39zm-1.7-20.2c-.06.19-.1.4-.1.64v19.6c0 .24.04.45.1.64l.08.08 10.98-10.98v-.26L1.56 3.48l-.08.08zm14.5 14.5l-3.66-3.66v-.27l3.66-3.66.08.05 4.33 2.46c1.24.7 1.24 1.85 0 2.56l-4.33 2.46-.08.06zm-4.15 1.63L.48 24.14c-.37.21-.71.18-.97-.07l10.98-10.98 10.34 5.95c-.26.27-.6.33-.99.11l-8.01-4.86z" />
              </svg>
              <div>
                <div className="text-xs opacity-70">Get it on</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </button>
          </div>
        </div>
        <div className="flex-1 flex justify-center items-end relative h-48 md:h-64">
          <div className="absolute right-0 bottom-0 w-full h-full bg-gradient-to-l from-primary/5 to-transparent" />
          <div className="w-64 h-48 md:w-80 md:h-56 bg-white/10 rounded-2xl mx-8 mb-4 flex items-center justify-center">
            <div className="text-white/50 text-center">
              <div className="text-4xl mb-2">🍽️</div>
              <div className="text-sm">Restaurant Dashboard</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
