import Link from 'next/link';

export default function Feed() {
  return (
    <div>
      {/* Header & Filters */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-background mb-3 leading-tight tracking-tight text-primary-fixed-dim dark:text-primary">
            Curated Opportunities
          </h2>
          <p className="font-body text-on-surface-variant max-w-2xl text-lg leading-relaxed">
            Discover funding and research positions tailored to your academic profile. AI curation updated daily.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-surface-container-lowest text-on-surface border border-outline-variant/30 rounded-full font-label text-sm flex items-center gap-2 hover:border-primary transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[18px]">tune</span>
            Match Score: 90%+
          </button>
          <button className="px-4 py-2 bg-surface-container-lowest text-on-surface border border-outline-variant/30 rounded-full font-label text-sm flex items-center gap-2 hover:border-primary transition-colors shadow-sm">
            Research Field
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </button>
          <button className="px-4 py-2 bg-surface-container-lowest text-on-surface border border-outline-variant/30 rounded-full font-label text-sm flex items-center gap-2 hover:border-primary transition-colors shadow-sm">
            Funding Type
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Feed */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Highlight Card (Span 8) */}
        <article className="md:col-span-8 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between border border-outline-variant/15 hover:shadow-lg transition-shadow relative overflow-hidden group min-h-[400px]">
          <div className="absolute inset-0 bg-gradient-to-br from-surface-container-lowest to-surface-container-low opacity-50 z-0"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-tertiary-container/20 text-tertiary rounded-full font-label text-xs font-semibold tracking-wide">
                <span className="material-symbols-outlined text-[14px]">stars</span>
                98% Match
              </span>
              <button className="text-outline hover:text-primary transition-colors">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>bookmark</span>
              </button>
            </div>
            <h3 className="font-headline text-3xl font-bold mb-4 group-hover:text-primary transition-colors leading-snug">
              The Rhodes Scholarship 2025: Oxford Doctoral Funding
            </h3>
            <p className="font-body text-on-surface-variant mb-6 text-base leading-relaxed max-w-3xl">
              Full financial support to pursue a degree at the University of Oxford. This curation specifically aligns with your ongoing research in computational linguistics and historical archives.
            </p>
            <div className="flex gap-4 flex-wrap mt-auto">
              <div className="flex items-center gap-2 text-sm text-secondary">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                <span className="font-label">Oxford, UK</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-secondary">
                <span className="material-symbols-outlined text-[18px]">payments</span>
                <span className="font-label">Fully Funded</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-secondary">
                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                <span className="font-label">Deadline: Oct 15</span>
              </div>
            </div>
          </div>
          <div className="relative z-10 mt-8 pt-6 border-t border-outline-variant/15 flex justify-between items-center">
            <span className="font-label text-sm text-on-surface font-medium">University of Oxford</span>
            <Link href="/detail" className="font-label text-primary font-medium hover:underline flex items-center gap-1 text-sm">
              View Details <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </article>

        {/* Standard Card (Span 4) */}
        <article className="md:col-span-4 bg-surface-container-low rounded-xl p-6 flex flex-col justify-between border border-outline-variant/15 hover:shadow-lg transition-shadow group">
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 bg-primary-container/20 text-primary rounded-full font-label text-xs font-semibold">
                Fellowship
              </span>
              <button className="text-outline hover:text-primary transition-colors">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>bookmark_add</span>
              </button>
            </div>
            <h3 className="font-headline text-xl font-bold mb-3 group-hover:text-primary transition-colors">
              NSF Graduate Research Fellowship Program (GRFP)
            </h3>
            <p className="font-body text-on-surface-variant text-sm line-clamp-3 mb-4">
              Five-year fellowship providing three years of financial support inclusive of an annual stipend of $37,000 for outstanding graduate students.
            </p>
          </div>
          <div>
            <div className="flex flex-col gap-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-secondary">
                <span className="material-symbols-outlined text-[16px]">account_balance</span>
                <span className="font-label">National Science Foundation</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-secondary">
                <span className="material-symbols-outlined text-[16px]">timer</span>
                <span className="font-label">Closes in 12 days</span>
              </div>
            </div>
            <Link href="/detail" className="block text-center w-full bg-surface-container-highest text-primary py-2.5 rounded-lg font-label text-sm font-medium hover:bg-surface-variant transition-colors">
              Review Match Criteria
            </Link>
          </div>
        </article>

        {/* Standard Card (Span 4) */}
        <article className="md:col-span-4 bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between border border-outline-variant/15 hover:shadow-lg transition-shadow group">
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 bg-surface-variant text-on-surface-variant rounded-full font-label text-xs font-semibold">
                Postdoc
              </span>
              <button className="text-outline hover:text-primary transition-colors">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>bookmark_add</span>
              </button>
            </div>
            <h3 className="font-headline text-xl font-bold mb-3 group-hover:text-primary transition-colors">
              Mellon Foundation Postdoctoral Fellowship in Humanities
            </h3>
            <p className="font-body text-on-surface-variant text-sm line-clamp-3 mb-4">
              Supporting emerging scholars whose work centers on the intersection of digital archives and historical narratives.
            </p>
          </div>
          <div>
            <div className="flex flex-col gap-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-secondary">
                <span className="material-symbols-outlined text-[16px]">domain</span>
                <span className="font-label">Stanford University</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-secondary">
                <span className="material-symbols-outlined text-[16px]">payments</span>
                <span className="font-label">$75,000 / year</span>
              </div>
            </div>
            <Link href="/detail" className="block text-center w-full bg-surface-container-highest text-primary py-2.5 rounded-lg font-label text-sm font-medium hover:bg-surface-variant transition-colors">
              Review Match Criteria
            </Link>
          </div>
        </article>

        {/* Standard Card (Span 4) */}
        <article className="md:col-span-4 bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between border border-outline-variant/15 hover:shadow-lg transition-shadow group">
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 bg-surface-variant text-on-surface-variant rounded-full font-label text-xs font-semibold">
                Grant
              </span>
              <button className="text-outline hover:text-primary transition-colors">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>bookmark_add</span>
              </button>
            </div>
            <h3 className="font-headline text-xl font-bold mb-3 group-hover:text-primary transition-colors">
              Digital Humanities Advancement Grants
            </h3>
            <p className="font-body text-on-surface-variant text-sm line-clamp-3 mb-4">
              Funding to support the implementation of innovative digital humanities projects that have successfully completed a start-up phase.
            </p>
          </div>
          <div>
            <div className="flex flex-col gap-2 mb-6">
              <div className="flex items-center gap-2 text-xs text-secondary">
                <span className="material-symbols-outlined text-[16px]">account_balance</span>
                <span className="font-label">NEH</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-secondary">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                <span className="font-label">Rolling Deadline</span>
              </div>
            </div>
            <Link href="/detail" className="block text-center w-full bg-surface-container-highest text-primary py-2.5 rounded-lg font-label text-sm font-medium hover:bg-surface-variant transition-colors">
              Review Match Criteria
            </Link>
          </div>
        </article>

        {/* Image Focus Card (Span 4) */}
        <article className="md:col-span-4 rounded-xl overflow-hidden group border border-outline-variant/15 relative h-80 flex flex-col justify-end">
          <img 
            alt="Study abroad" 
            className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-105 transition-transform duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjMKNnCNAYKMzVJZEElv8B1cM71BhW_5Qk2NDyzhQcLDClLFaoF6MgPR3inD3RIs9W_XeHXHJbjnk0Qb2VG6JSY1UD9pe7vPNh1ROGzHzzpi5ou1CEsSjjfZ3QckV_wGoEV2lFbzSPWXVAkm-gXBUSEOMc8ea-Z0FrWMvffrB7iysYiP8bHHP6NDYx1VErbj9IwMDDw9EN22QZ1lCVtGhFp3MDZYZKGhfCfSDnmolVEKJmZJbwb5_QXt1HsFl9ubmewCm5l4KF7f9u"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/60 to-transparent z-10"></div>
          <div className="relative z-20 p-6 text-inverse-on-surface">
            <span className="inline-flex items-center px-2.5 py-0.5 bg-inverse-primary/20 text-inverse-primary rounded-full font-label text-xs font-semibold mb-3 backdrop-blur-sm">
              Study Abroad
            </span>
            <h3 className="font-headline text-xl font-bold mb-2 text-white">Fulbright U.S. Student Program</h3>
            <p className="font-body text-sm line-clamp-2 text-white/80 mb-4">
              Expanding perspectives through academic and professional advancement globally.
            </p>
            <Link href="/detail" className="font-label text-inverse-primary font-medium hover:text-white flex items-center gap-1 text-sm transition-colors">
              Explore Locations <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
