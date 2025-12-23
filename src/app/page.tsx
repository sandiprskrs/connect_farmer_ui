import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Massive Hero */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1592321114052-19bc03940242?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            alt="Farm Sunlight"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl">
          <div className="animate-fade-in-up">
            <div className="flex justify-center mb-8">
              <img
                src="/farmer-logo.png"
                className="h-48 md:h-64 object-contain animate-fade-in drop-shadow-2xl"
                alt="Shetkari Raja Logo"
              />
            </div>
            <span className="text-yellow-400 font-black uppercase tracking-[0.5em] text-sm mb-6 block drop-shadow-md">Est. 2024 • Organic Pride</span>
            <h1 className="text-7xl md:text-[8rem] font-black text-white mb-8 tracking-tighter leading-none shadow-sm">
              PURE <span className="text-green-400 underline decoration-green-400/30 decoration-8 underline-offset-[20px]">ORGANIC</span><br />
              HARVEST.
            </h1>
            <p className="text-xl md:text-4xl text-white/90 font-medium mb-12 max-w-3xl mx-auto leading-tight italic decoration-green-500/30 underline underline-offset-[10px]">
              Harvested at dawn, delivered by noon. <br /> Local connection. Pure taste.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/login" className="btn-premium !px-16 !py-6 !text-3xl w-full sm:w-auto text-center shadow-2xl hover:scale-105 active:scale-95 transition-all">
                BUY FRESH
              </Link>
              <Link href="/login" className="px-16 py-6 rounded-2xl border-4 border-white/50 text-white font-black text-3xl hover:bg-white hover:text-green-900 transition-all w-full sm:w-auto text-center backdrop-blur-md">
                FARMER ENTRY
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-4xl opacity-50 select-none">
          🖱️
        </div>
      </header>

      {/* Value Props Section */}
      <section className="py-40 bg-slate-50 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="text-6xl font-black text-gray-900 tracking-tighter mb-6 uppercase">Why It Matters</h2>
            <div className="h-2 w-24 bg-green-600 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-500 font-medium leading-relaxed">We&apos;re redefining the journey from soil to plate. By connecting you directly with the field, we ensure maximum taste and zero waste.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {[
              { title: 'Zero Waste', desc: 'We only harvest what is ordered in our morning run. Zero rot, absolute freshness.', icon: '♻️' },
              { title: 'Farmer First', desc: 'Removing middlemen returns 40% more value directly to the soil and the grower.', icon: '💰' },
              { title: 'True Trace', desc: 'Scan any harvest bag to see the exact field and soil conditions of your food.', icon: '📍' }
            ].map((prop, i) => (
              <div key={i} className="group glass p-12 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 border-white/80">
                <div className="text-7xl mb-10 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500 inline-block">{prop.icon}</div>
                <h3 className="text-4xl font-black mb-6 text-gray-900 uppercase tracking-tighter">{prop.title}</h3>
                <p className="text-gray-500 font-bold text-lg leading-relaxed opacity-80">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
