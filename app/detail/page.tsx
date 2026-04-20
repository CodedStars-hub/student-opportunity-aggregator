import Link from 'next/link';

export default function Detail() {
  return (
    <div>
      {/* Header Section */}
      <header className="mb-12">
        <div className="flex items-center gap-2 text-sm text-secondary font-label mb-4">
          <Link href="/feed" className="hover:text-primary transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">arrow_back</span> Back to Feed
          </Link>
          <span>/</span>
          <span>Fellowships</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl text-on-background leading-tight mb-2">The Rhodes Scholarship</h1>
            <p className="text-xl text-on-surface-variant font-headline italic">University of Oxford, United Kingdom</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-surface-container-high text-primary hover:bg-surface-variant px-6 py-3 rounded-full font-label transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>bookmark</span> Save
            </button>
            <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-3 rounded-full font-label font-bold hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
              Begin Application
            </button>
          </div>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Hero Image Card */}
        <div className="md:col-span-2 row-span-2 rounded-xl overflow-hidden relative min-h-[400px] group">
          <img 
            alt="Oxford University campus" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNFcVlCNMWkhZp0M86WoNYGdGevDwUK2WGAs122EdpatNZKyFbb2kb_LvA7uhcUgyFgGBVwsMqwhp-aJL6iTaMl9db3AjbWxm4sQphYuPMzkvgUpXduvyhJaDJoPeaLN7NDtESU60ygMr9D9SHMclDQbKGdUnYCCjXdunbY4FT_0JfyduaEcYgb-6c1gES_arigXNn-fSp0ziSXHt0CX5zAq4QcnxmYX7NHfN-6-t_MD7rLI56yKUXSY3FGdCGEVyk8Zd_zPBn-DWh"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 text-on-primary">
            <div className="inline-flex items-center gap-1 bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-xs font-label uppercase tracking-widest mb-4">
              <span className="material-symbols-outlined text-[14px]">star</span> Highly Competitive
            </div>
            <p className="font-body text-lg max-w-lg">A fully funded, full time, postgraduate award which enables talented young people from around the world to study at the University of Oxford.</p>
          </div>
        </div>

        {/* AI Match Analysis */}
        <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/15 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">auto_awesome</span>
            <h3 className="font-headline text-lg text-on-surface">AI Match Analysis</h3>
          </div>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-4xl font-headline text-primary">92%</span>
            <span className="text-sm text-secondary font-label mb-1 uppercase tracking-wider">Fit Score</span>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-4">Your background in Environmental Policy aligns strongly with the scholarship's emphasis on public service and leadership. Your recent publication history gives you a notable edge.</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-label">
              <span className="text-on-surface">Academic Excellence</span>
              <span className="text-tertiary">Strong Match</span>
            </div>
            <div className="w-full bg-surface-variant rounded-full h-1.5">
              <div className="bg-tertiary h-1.5 rounded-full" style={{ width: '95%' }}></div>
            </div>
            <div className="flex items-center justify-between text-xs font-label pt-2">
              <span className="text-on-surface">Leadership Potential</span>
              <span className="text-primary">Very Strong</span>
            </div>
            <div className="w-full bg-surface-variant rounded-full h-1.5">
              <div className="bg-primary h-1.5 rounded-full" style={{ width: '88%' }}></div>
            </div>
          </div>
        </div>

        {/* Key Details */}
        <div className="bg-surface-dim rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-headline text-lg text-on-surface mb-4">Key Parameters</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-0.5">attach_money</span>
                <div>
                  <p className="font-label text-sm text-on-surface">Full Funding</p>
                  <p className="text-xs text-on-surface-variant">Tuition + Stipend (£18,180/yr)</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-0.5">schedule</span>
                <div>
                  <p className="font-label text-sm text-on-surface">2-3 Years</p>
                  <p className="text-xs text-on-surface-variant">Duration of study</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-0.5">group</span>
                <div>
                  <p className="font-label text-sm text-on-surface">Cohort Size</p>
                  <p className="text-xs text-on-surface-variant">~100 Scholars annually</p>
                </div>
              </li>
            </ul>
          </div>
          <button className="text-primary font-label text-sm flex items-center gap-1 hover:underline mt-6">
            View official guidelines <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          </button>
        </div>

        {/* Timeline */}
        <div className="md:col-span-3 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/15 mt-4">
          <h3 className="font-headline text-2xl text-on-surface mb-8">Application Timeline</h3>
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-surface-variant md:left-0 md:top-[15px] md:bottom-auto md:w-full md:h-0.5 md:bg-surface-variant"></div>
            <div className="flex flex-col md:flex-row gap-8 md:gap-4 justify-between relative">
              {/* Step 1 */}
              <div className="flex flex-row md:flex-col items-start md:items-center gap-4 flex-1">
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label font-bold text-sm z-10 shrink-0 shadow-sm border-2 border-surface-container-lowest">1</div>
                <div className="md:text-center mt-1 md:mt-0">
                  <p className="font-label text-sm text-on-surface mb-1">Internal Endorsement</p>
                  <p className="font-headline text-primary mb-1">Aug 15, 2026</p>
                  <p className="text-xs text-on-surface-variant">University specific deadline</p>
                </div>
              </div>
              {/* Step 2 */}
              <div className="flex flex-row md:flex-col items-start md:items-center gap-4 flex-1">
                <div className="w-8 h-8 rounded-full bg-surface-variant text-secondary flex items-center justify-center font-label font-bold text-sm z-10 shrink-0 border-2 border-surface-container-lowest">2</div>
                <div className="md:text-center mt-1 md:mt-0">
                  <p className="font-label text-sm text-on-surface mb-1">National Application</p>
                  <p className="font-headline text-on-surface mb-1">Oct 03, 2026</p>
                  <p className="text-xs text-on-surface-variant">Global submission portal</p>
                </div>
              </div>
              {/* Step 3 */}
              <div className="flex flex-row md:flex-col items-start md:items-center gap-4 flex-1">
                <div className="w-8 h-8 rounded-full bg-surface-variant text-secondary flex items-center justify-center font-label font-bold text-sm z-10 shrink-0 border-2 border-surface-container-lowest">3</div>
                <div className="md:text-center mt-1 md:mt-0">
                  <p className="font-label text-sm text-on-surface mb-1">Final Interviews</p>
                  <p className="font-headline text-on-surface mb-1">Nov 2026</p>
                  <p className="text-xs text-on-surface-variant">District level interviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Requirements Detailed */}
        <div className="md:col-span-3 mt-4 mb-8">
          <h3 className="font-headline text-2xl text-on-surface mb-6 border-b border-surface-variant pb-2">Detailed Requirements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            <div>
              <h4 className="font-label text-sm uppercase tracking-widest text-secondary mb-3">Eligibility</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] text-tertiary mt-0.5">check_circle</span>
                  Citizen or lawful permanent resident of eligible country.
                </li>
                <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] text-tertiary mt-0.5">check_circle</span>
                  Age 18-23 on October 1st of year of application.
                </li>
                <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] text-tertiary mt-0.5">check_circle</span>
                  Completed undergraduate degree with GPA 3.70 or higher.
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-label text-sm uppercase tracking-widest text-secondary mb-3">Materials Required</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] text-outline mt-0.5">description</span>
                  Personal Statement (1,000 words max)
                </li>
                <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] text-outline mt-0.5">list_alt</span>
                  Academic Statement of Study (350 words)
                </li>
                <li className="flex items-start gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] text-outline mt-0.5">group</span>
                  5-8 Letters of Recommendation (min 4 academic)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
