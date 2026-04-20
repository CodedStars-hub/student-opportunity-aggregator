import Link from 'next/link';

export default function Profile() {
  return (
    <div className="space-y-12">
      {/* Profile Header */}
      <section className="flex flex-col md:flex-row gap-8 items-start md:items-center">
        <div className="h-32 w-32 rounded-full overflow-hidden bg-surface-container-high border-4 border-surface-container-lowest shadow-sm">
          <img 
            alt="Student avatar" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhW-HfOhyjC-Hdktv8AgEoqXW-LngvvDFtj2WdXu7Wt5O2n8rxcabtRvcvt1trjhwCaQBRX6vQb9ITfmjMeU3WOsYbHFnJ-aXh3AWHhGNm4XvbStUsgP5DRU3f3FGv_Il8ksvcAtA3ZZiNK7gq1Ktstm_2cyxFKyzUDfpu6_UiDJ1XI5d0s-4UHMaqtLQMkizepSitcLThkT1P5LjNswBVq9-d4m4_L7RPrq1PoMJ37PTq5yKnkcRr5gTrjae-EcqjYu91oNjkApcs"
          />
        </div>
        <div className="flex-1">
          <h1 className="font-headline text-4xl text-on-surface mb-2">Eleanor Vance</h1>
          <p className="font-body text-on-surface-variant text-lg">M.Sc. Candidate, Cognitive Science & AI Ethics</p>
          <div className="flex gap-4 mt-4">
            <span className="px-3 py-1 bg-surface-container text-on-surface-variant text-sm font-label rounded-full">Stanford University</span>
            <span className="px-3 py-1 bg-surface-container text-on-surface-variant text-sm font-label rounded-full">Class of 2026</span>
          </div>
        </div>
        <button className="px-6 py-2 bg-surface-container-high text-primary font-body text-sm font-medium rounded-lg hover:bg-surface-variant transition-colors">
          Edit Profile
        </button>
      </section>

      {/* Bento Grid Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Academic Portfolio (Spans 2 cols) */}
        <section className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 flex flex-col gap-6 relative overflow-hidden border border-outline-variant/15">
          <div className="absolute inset-0 bg-gradient-to-br from-surface-container-lowest to-surface-container-low opacity-50 z-0 pointer-events-none"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-headline text-2xl text-on-surface">Academic Portfolio</h2>
              <button className="text-primary text-sm font-body hover:underline">View Full Archive</button>
            </div>
            <div className="space-y-4">
              <article className="p-4 bg-surface-container rounded-lg border border-outline-variant/15 hover:bg-surface-container-high transition-colors cursor-pointer flex gap-4 items-start">
                <div className="p-2 bg-primary-container/20 text-primary rounded-md mt-1">
                  <span className="material-symbols-outlined text-[20px]">article</span>
                </div>
                <div>
                  <h3 className="font-headline text-lg text-on-surface">Algorithmic Bias in Early Childhood Education Systems</h3>
                  <p className="font-body text-sm text-on-surface-variant mt-1 line-clamp-2">An analysis of demographic skew in adaptive learning platforms used in K-12 environments.</p>
                  <div className="flex gap-3 mt-3">
                    <span className="text-xs font-label text-tertiary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Published Oct 2025</span>
                    <span className="text-xs font-label text-secondary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">group</span> Peer Reviewed</span>
                  </div>
                </div>
              </article>
              <article className="p-4 bg-surface-container rounded-lg border border-outline-variant/15 hover:bg-surface-container-high transition-colors cursor-pointer flex gap-4 items-start">
                <div className="p-2 bg-primary-container/20 text-primary rounded-md mt-1">
                  <span className="material-symbols-outlined text-[20px]">psychology</span>
                </div>
                <div>
                  <h3 className="font-headline text-lg text-on-surface">Neural Correlates of Empathy in LLM Interactions</h3>
                  <p className="font-body text-sm text-on-surface-variant mt-1 line-clamp-2">Thesis abstract: Investigating human emotional attachment to conversational agents using fMRI data.</p>
                  <div className="flex gap-3 mt-3">
                    <span className="text-xs font-label text-tertiary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">sync</span> In Progress</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Application Status Tracker */}
        <section className="bg-surface-container-lowest rounded-xl p-8 flex flex-col gap-6 border border-outline-variant/15">
          <h2 className="font-headline text-2xl text-on-surface">Active Applications</h2>
          <div className="space-y-6 flex-1">
            {/* Status Item 1 */}
            <div className="relative pl-6 border-l-2 border-primary-container">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-surface-container-lowest"></div>
              <h3 className="font-headline text-md text-on-surface leading-tight">Rhodes Scholarship</h3>
              <p className="font-body text-xs text-on-surface-variant mt-1">Oxford University</p>
              <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-tertiary-container/30 text-tertiary rounded text-xs font-label">
                <span className="material-symbols-outlined text-[14px]">hourglass_empty</span> Under Review
              </div>
            </div>
            {/* Status Item 2 */}
            <div className="relative pl-6 border-l-2 border-surface-variant">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface-variant border-4 border-surface-container-lowest"></div>
              <h3 className="font-headline text-md text-on-surface leading-tight">NSF Graduate Research Fellowship</h3>
              <p className="font-body text-xs text-on-surface-variant mt-1">Cognitive Science Panel</p>
              <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-surface-container text-secondary rounded text-xs font-label">
                <span className="material-symbols-outlined text-[14px]">edit_document</span> Draft in Progress
              </div>
            </div>
            {/* Status Item 3 */}
            <div className="relative pl-6">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface-variant border-4 border-surface-container-lowest"></div>
              <h3 className="font-headline text-md text-on-surface leading-tight">DeepMind Ethics Grant</h3>
              <p className="font-body text-xs text-on-surface-variant mt-1">Research Proposal</p>
              <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-surface-container text-secondary rounded text-xs font-label">
                <span className="material-symbols-outlined text-[14px]">pending_actions</span> Awaiting Documents
              </div>
            </div>
          </div>
          <button className="w-full py-3 mt-auto text-primary font-body text-sm font-medium hover:bg-surface-container rounded-lg transition-colors border border-outline-variant/15">
            View All Opportunities
          </button>
        </section>

        {/* AI Career Path Suggestions (Full Width below) */}
        <section className="md:col-span-3 bg-gradient-to-r from-surface-container-lowest to-surface-container p-8 rounded-xl relative overflow-hidden border border-outline-variant/15">
          <div className="flex justify-between items-end mb-8 relative z-10">
            <div className="max-w-2xl">
              <h2 className="font-headline text-2xl text-on-surface flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                Curated Trajectories
              </h2>
              <p className="font-body text-sm text-on-surface-variant">Based on your portfolio and recent scholarship trends, our AI suggests these potential pathways.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {/* Path Card 1 */}
            <div className="bg-surface-container-lowest/80 backdrop-blur-sm p-6 rounded-lg border border-outline-variant/20 hover:-translate-y-1 transition-transform shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <h3 className="font-headline text-lg text-primary mb-2">AI Policy Advisor</h3>
              <p className="font-body text-sm text-on-surface-variant mb-4">Leverage your ethics background to guide governmental tech regulation.</p>
              <div className="space-y-2">
                <div className="text-xs font-label flex justify-between items-center text-secondary">
                  <span>Match Score</span>
                  <span className="text-tertiary font-bold">94%</span>
                </div>
                <div className="w-full bg-surface-variant h-1 rounded-full overflow-hidden">
                  <div className="bg-tertiary h-full" style={{ width: '94%' }}></div>
                </div>
              </div>
            </div>
            {/* Path Card 2 */}
            <div className="bg-surface-container-lowest/80 backdrop-blur-sm p-6 rounded-lg border border-outline-variant/20 hover:-translate-y-1 transition-transform shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <h3 className="font-headline text-lg text-primary mb-2">Computational Ethicist</h3>
              <p className="font-body text-sm text-on-surface-variant mb-4">Research role within major tech labs focusing on aligning LLMs with human values.</p>
              <div className="space-y-2">
                <div className="text-xs font-label flex justify-between items-center text-secondary">
                  <span>Match Score</span>
                  <span className="text-tertiary font-bold">88%</span>
                </div>
                <div className="w-full bg-surface-variant h-1 rounded-full overflow-hidden">
                  <div className="bg-tertiary h-full" style={{ width: '88%' }}></div>
                </div>
              </div>
            </div>
            {/* Path Card 3 */}
            <div className="bg-surface-container-lowest/80 backdrop-blur-sm p-6 rounded-lg border border-outline-variant/20 hover:-translate-y-1 transition-transform shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <h3 className="font-headline text-lg text-primary mb-2">EdTech Product Lead</h3>
              <p className="font-body text-sm text-on-surface-variant mb-4">Apply your research on early childhood systems to build bias-free adaptive platforms.</p>
              <div className="space-y-2">
                <div className="text-xs font-label flex justify-between items-center text-secondary">
                  <span>Match Score</span>
                  <span className="text-tertiary font-bold">82%</span>
                </div>
                <div className="w-full bg-surface-variant h-1 rounded-full overflow-hidden">
                  <div className="bg-tertiary h-full" style={{ width: '82%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
