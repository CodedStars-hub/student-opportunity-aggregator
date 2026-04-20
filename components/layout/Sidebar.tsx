import Link from 'next/link';

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col h-[calc(100vh-80px)] w-64 bg-surface p-4 space-y-2 sticky top-[80px] border-r border-outline-variant/10">
      <div className="mb-8 px-4">
        <p className="font-headline text-xl font-bold text-primary dark:text-primary-fixed">Alexandria</p>
        <p className="text-xs text-on-surface-variant font-label uppercase tracking-widest mt-1">The Digital Curator</p>
      </div>
      <nav className="flex-grow space-y-1">
        <Link href="/feed" className="flex items-center gap-3 px-4 py-3 text-sm font-label tracking-tight bg-primary-container/20 text-primary dark:text-primary-fixed font-bold rounded-lg scale-98 transition-transform">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          Opportunity Feed
        </Link>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-label tracking-tight text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">
          <span className="material-symbols-outlined">bookmark</span>
          Saved Research
        </Link>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-label tracking-tight text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">
          <span className="material-symbols-outlined">description</span>
          My Applications
        </Link>
        <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-label tracking-tight text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">
          <span className="material-symbols-outlined">school</span>
          Scholarly Profile
        </Link>
      </nav>
      <div className="mt-auto px-4">
        <Link href="/" className="flex justify-center items-center w-full py-3 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-lg font-label font-bold text-sm shadow-sm hover:opacity-90 transition-opacity">
          New Search
        </Link>
      </div>
    </aside>
  );
}
