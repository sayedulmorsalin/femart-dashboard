export default function PromoBanners() {
  const banners = [
    {
      id: 1,
      label: "🔥 Hot Deals",
      title: "Men's Fashion",
      subtitle: "Up to 60% off",
      bg: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)",
      image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&q=80",
    },
    {
      id: 2,
      label: "✨ New Season",
      title: "Women's Style",
      subtitle: "Fresh arrivals daily",
      bg: "linear-gradient(135deg, #7c1d5f 0%, #db2777 100%)",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=80",
    },
    {
      id: 3,
      label: "⚡ Today Only",
      title: "Electronics",
      subtitle: "Best price guaranteed",
      bg: "linear-gradient(135deg, #064e3b 0%, #059669 100%)",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 md:px-4 mb-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {banners.map((b) => (
          <div
            key={b.id}
            className="promo-banner relative cursor-pointer rounded-xl overflow-hidden shadow-lg"
            style={{ background: b.bg, minHeight: "200px" }}
            id={`promo-banner-${b.id}`}
          >
            <img
              src={b.image}
              alt={b.title}
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="promo-banner-content relative z-10 flex flex-col justify-between h-full" style={{ minHeight: "200px" }}>
              <span className="promo-banner-badge font-black text-white bg-white/20 tracking-wider uppercase w-fit shadow-sm">{b.label}</span>
              <div className="mt-4 text-left">
                <h3 className="promo-banner-title text-white drop-shadow-sm">{b.title}</h3>
                <p className="promo-banner-subtitle text-white/90 leading-relaxed">{b.subtitle}</p>
                <button className="promo-banner-button bg-white text-purple-700 font-black hover:bg-purple-50 transition-all shadow-md hover:scale-105 active:scale-95 duration-200">
                  Shop Now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
