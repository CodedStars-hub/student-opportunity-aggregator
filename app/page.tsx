import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center space-y-10 min-h-[614px]">
        <div className="space-y-6 max-w-3xl">
          <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight text-on-surface">
            Curating your scholarly legacy.
          </h1>
          <p className="font-body text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            Alexandria sifts through millions of academic opportunities, grants, and scholarships to curate a path uniquely tailored to your academic profile.
          </p>
        </div>
        <div className="w-full max-w-2xl relative">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-outline">search</span>
          </div>
          <input 
            className="w-full pl-16 pr-20 py-6 bg-surface-container-lowest outline outline-1 outline-outline-variant/30 text-on-surface font-body text-lg rounded-full focus:outline-primary focus:outline-2 transition-all placeholder:text-outline/70 shadow-sm" 
            placeholder="Ask Alexandria to find your next opportunity..." 
            type="text"
          />
          <button className="absolute inset-y-2 right-2 px-6 bg-primary text-on-primary rounded-full font-label font-bold text-sm hover:bg-primary-container transition-colors flex items-center justify-center">
            Search
          </button>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="space-y-12">
        <div className="flex items-end justify-between border-b border-outline-variant/20 pb-4">
          <div>
            <h2 className="font-headline text-3xl font-bold text-on-surface">AI-Curated Pathways</h2>
            <p className="font-body text-on-surface-variant mt-2">Personalized opportunities discovered for you.</p>
          </div>
          <Link href="/feed" className="font-label text-sm text-primary hover:underline flex items-center gap-1">
            View all <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {/* Large Card */}
          <Link href="/detail" className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-xl bg-surface-container-low group cursor-pointer border border-outline-variant/10 hover:border-outline-variant/30 transition-all p-8 flex flex-col justify-end">
            <div className="absolute inset-0 z-0">
              <img 
                alt="Library interior" 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUjMS-24nuEtds5jMf6yApZJFjyH_1ZlV-6IP_ziWX_6NvdVMYRNNamFNqrDeaJt2hvXUa4pcqTZuA9dJ86nXAI4Epekm-85cUUlWuQu3-ANB9tDXScfKaCGBdXkLDPbSCMt-ABoM1PdZagDnuUQzOR4e9sUim6pbcJl4x1dBbzglcTU9BNQgz0rmqxwfdfbeZDAmPffcSYTieV_l1p6PU6O7WU5DCqtEkWMd70hbx3UU1MZkUu9sM6Z7vsUXnLRwj8L-cqfszDn4J"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/40 to-transparent"></div>
            </div>
            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary/20 text-tertiary-fixed font-label text-xs uppercase tracking-wider backdrop-blur-sm border border-tertiary/30">
                <span className="material-symbols-outlined text-[14px]">stars</span> Highest Match
              </span>
              <h3 className="font-headline text-4xl font-bold text-inverse-on-surface leading-tight">National Science Foundation Graduate Research Fellowship</h3>
              <p className="font-body text-inverse-on-surface/80 max-w-md line-clamp-2">Three years of support for graduate study leading to research-based master's or doctoral degrees.</p>
            </div>
          </Link>
          
          {/* Small Card 1 */}
          <Link href="/detail" className="rounded-xl bg-surface-container flex flex-col p-6 hover:bg-surface-container-high transition-colors cursor-pointer group border border-outline-variant/10">
            <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary mb-6">
              <span className="material-symbols-outlined text-2xl">school</span>
            </div>
            <h4 className="font-headline text-xl font-bold text-on-surface mb-2">Rhodes Scholarship</h4>
            <p className="font-body text-sm text-on-surface-variant flex-grow">Postgraduate awards supporting exceptional students at the University of Oxford.</p>
            <div className="mt-4 flex items-center gap-2 text-xs font-label text-outline uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px]">schedule</span> Deadline in 4 days
            </div>
          </Link>
          
          {/* Small Card 2 */}
          <Link href="/detail" className="rounded-xl bg-surface-container flex flex-col p-6 hover:bg-surface-container-high transition-colors cursor-pointer group border border-outline-variant/10">
            <div className="w-12 h-12 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary mb-6">
              <span className="material-symbols-outlined text-2xl">biotech</span>
            </div>
            <h4 className="font-headline text-xl font-bold text-on-surface mb-2">Stanford Bio-X Fellowship</h4>
            <p className="font-body text-sm text-on-surface-variant flex-grow">Interdisciplinary research funding bridging biology and engineering disciplines.</p>
            <div className="mt-4 flex items-center gap-2 text-xs font-label text-outline uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px]">schedule</span> Deadline in 2 weeks
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
