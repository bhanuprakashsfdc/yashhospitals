function OurStory() {
  return (
    <>
      <main className="pt-20">
        {/* Hero Split Section */}
        <section className="relative min-h-[921px] flex flex-col md:flex-row overflow-hidden">
          {/* Left Side: Visual Anchor */}
          <div className="md:w-1/2 relative min-h-[500px] md:min-h-0">
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-background/0 to-background"></div>
            <img alt="Clinical luxury environment" className="w-full h-full object-cover grayscale-[20%] opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbdcb11vRHNoN490FEDGTmbbSHdpQrNCfdJjN3OooHdIJlZjHiAc7bEE4aWgFAAzIzutYw10QOXHU7lz0-M-uV3rlWl48wPN3vstE785WnUXmX6VqU08rCgf8_YUXPzT8ca1xbfob9hTlHT3IVSCgfl6Hy9prcZfpLJVvzl2bt2YV-WS_NCUuHbBLFnzEw7Umth5owlySzYjBwQVrPBgWFpOHkloOmnzkcUJC4Rn3tL6OcG_K2FtIBwr2Bp0LkU8pyNgSLORjcQsmx" />
            <div className="absolute bottom-12 left-12 z-20 glass-card p-8 rounded-xl max-w-sm shadow-2xl shadow-cyan-950/10">
              <span className="text-tertiary font-headline text-xs tracking-widest font-bold uppercase block mb-2">ESTABLISHED 2009</span>
              <h2 className="font-headline text-3xl font-extrabold text-primary mb-4 leading-tight">Redefining the Healing Experience.</h2>
              <p className="text-on-surface-variant text-sm leading-relaxed">Where medical excellence meets unprecedented luxury and human compassion.</p>
            </div>
          </div>
          
          {/* Right Side: Content Blocks */}
          <div className="md:w-1/2 px-12 py-20 md:py-32 flex flex-col justify-center space-y-16">
            <div className="space-y-4">
              <span className="text-tertiary font-headline text-sm tracking-widest font-bold uppercase">WHO WE ARE</span>
              <h1 className="font-headline text-5xl md:text-6xl font-black text-on-background leading-[1.1] tracking-tight">The Sanctuary of <span className="text-gradient">Care.</span></h1>
              <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed font-light">Yash Hospitals isn't just a medical facility; it is a digital and physical sanctuary designed to prioritize patient tranquility alongside world-class clinical outcomes.</p>
            </div>
            
            {/* Mission Vision Values - Bento Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pr-12">
              <div className="space-y-4 group">
                <div className="w-12 h-12 rounded-full clinical-glow flex items-center justify-center text-white shadow-lg shadow-cyan-900/10 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">flag</span>
                </div>
                <h3 className="font-headline text-xl font-bold text-primary">Mission</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">To provide world-class clinical care through a seamless blend of technology and empathetic human touch.</p>
              </div>
              <div className="space-y-4 group">
                <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">visibility</span>
                </div>
                <h3 className="font-headline text-xl font-bold text-primary">Vision</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Pioneering a future where healthcare is accessible, transparent, and inherently healing for the mind and body.</p>
              </div>
              <div className="col-span-1 md:col-span-2 p-8 bg-surface-container-low rounded-2xl border border-white/50 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full clinical-glow flex items-center justify-center text-white">
                    <span className="material-symbols-outlined">verified_user</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold text-primary">Core Values</h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="font-headline font-bold text-primary text-xs uppercase tracking-tighter">Transparency</p>
                  </div>
                  <div className="text-center border-x border-outline-variant/30">
                    <p className="font-headline font-bold text-primary text-xs uppercase tracking-tighter">Excellence</p>
                  </div>
                  <div className="text-center">
                    <p className="font-headline font-bold text-primary text-xs uppercase tracking-tighter">Empathy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Milestones Section */}
        <section className="py-32 px-12 max-w-[1920px] mx-auto overflow-hidden">
          <div className="relative bg-surface-container-low rounded-[3rem] p-16 md:p-24 shadow-2xl shadow-cyan-950/5">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary/5 rounded-full blur-3xl -ml-32 -mb-32"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
              <div className="md:w-1/3">
                <span className="text-tertiary font-headline text-sm tracking-widest font-bold uppercase block mb-4">OUR IMPACT</span>
                <h2 className="font-headline text-4xl font-extrabold text-on-background mb-6 leading-tight">Milestones of Trust & Healing.</h2>
                <p className="text-on-surface-variant font-light mb-8">Over a decade of dedicated service to our community, constantly evolving to meet the highest global standards.</p>
                <button className="group flex items-center gap-3 text-primary font-bold font-headline">
                  Learn more about our history
                  <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </button>
              </div>
              <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Stat 1 */}
                <div className="glass-card p-10 rounded-3xl shadow-xl shadow-cyan-900/5 text-center transform hover:-translate-y-2 transition-transform duration-500">
                  <div className="mb-4">
                    <span className="material-symbols-outlined text-4xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                  </div>
                  <div className="text-5xl font-black font-headline text-primary mb-2">15+</div>
                  <div className="text-on-surface-variant font-medium tracking-wide uppercase text-[10px]">Years Experience</div>
                </div>
                {/* Stat 2 */}
                <div className="glass-card p-10 rounded-3xl shadow-xl shadow-cyan-900/5 text-center transform hover:-translate-y-2 transition-transform duration-500">
                  <div className="mb-4">
                    <span className="material-symbols-outlined text-4xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
                  </div>
                  <div className="text-5xl font-black font-headline text-primary mb-2">50k+</div>
                  <div className="text-on-surface-variant font-medium tracking-wide uppercase text-[10px]">Patients Healed</div>
                </div>
                {/* Stat 3 */}
                <div className="glass-card p-10 rounded-3xl shadow-xl shadow-cyan-900/5 text-center transform hover:-translate-y-2 transition-transform duration-500">
                  <div className="mb-4">
                    <span className="material-symbols-outlined text-4xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
                  </div>
                  <div className="text-5xl font-black font-headline text-primary mb-2">25+</div>
                  <div className="text-on-surface-variant font-medium tracking-wide uppercase text-[10px]">Expert Doctors</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Quote */}
        <section className="py-24 text-center max-w-4xl mx-auto px-12">
          <span className="material-symbols-outlined text-6xl text-primary/20 mb-8">format_quote</span>
          <h3 className="font-headline text-3xl italic font-light text-on-surface leading-relaxed mb-8">
            "Healing is not merely a clinical process; it is a spiritual journey. At Yash, we curate the environment that allows the human body to do what it does best—thrive."
          </h3>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200">
              <img alt="Founder Portrait" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwAzBHFeC1NTEcuSDT6TinHsky50noyVeuWqiz_ey2-AR2SsUcHXDotrM085Zfk8dzRS7gvhWnJgY2237Jclvzd9ZQW5A6B7nS9JJQoQti6vnZhm1TJUKEvIRdzyvqjwjnATUwUwsdqrxKlg9IyLR0VZr9zCa2gmLIh9-muDzKnlH40KeC1t0iTUylKfL5faQg3nSPClW384Bx07FO6x8ce6Dwofz8kRYFAwj6MX-7a9NDO4p1QR7Ph12d9shotKy_SXpMQAjFL2v_" />
            </div>
            <div className="text-left">
              <p className="font-headline font-bold text-primary">Dr. Vikram Yash</p>
              <p className="text-xs text-on-surface-variant uppercase tracking-widest font-medium">Founder & Chief Surgeon</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default OurStory;