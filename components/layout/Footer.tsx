import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full flex flex-col md:flex-row justify-between items-center gap-6 p-12 bg-surface-container-low pb-24 md:pb-12 border-t border-outline-variant/10">
      <div className="font-headline italic font-medium text-on-surface text-lg">Alexandria</div>
      <div className="flex flex-wrap justify-center gap-6 font-label text-xs text-on-surface-variant">
        <Link href="#" className="no-underline hover:text-primary transition-colors">Archives</Link>
        <Link href="#" className="no-underline hover:text-primary transition-colors">Privacy Policy</Link>
        <Link href="#" className="no-underline hover:text-primary transition-colors">Methodology</Link>
        <Link href="#" className="no-underline hover:text-primary transition-colors">Support</Link>
      </div>
      <p className="font-label text-xs text-on-surface-variant text-center md:text-right">
        © 2026 Alexandria AI. Archival data & scholarly opportunities curated daily.
      </p>
    </footer>
  );
}
