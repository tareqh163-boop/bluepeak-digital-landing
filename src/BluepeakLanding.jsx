import React from 'react'

export default function BluepeakLanding() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen text-slate-900 bg-gradient-to-b from-slate-50 to-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
              {/* Mountain mark */}
              <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <rect width="64" height="64" rx="14" fill="#0A2A6E"/>
                <path d="M12 44l12-16 8 10 6-8 14 14H12z" fill="#ffffff"/>
                <path d="M24 28l4 4m10-2l2 2" stroke="#7FB3FF" strokeWidth="2"/>
              </svg>
              <div className="leading-tight">
                <div className="font-extrabold tracking-tight text-slate-900">Bluepeak Digital</div>
                <div className="text-xs text-slate-500">Smart strategies, real results</div>
              </div>
            </div>
            {/* Nav */}
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <button onClick={() => scrollTo('services')} className="hover:text-slate-900 text-slate-600">Services</button>
              <button onClick={() => scrollTo('work')} className="hover:text-slate-900 text-slate-600">Work</button>
              <button onClick={() => scrollTo('process')} className="hover:text-slate-900 text-slate-600">Process</button>
              <button onClick={() => scrollTo('pricing')} className="hover:text-slate-900 text-slate-600">Pricing</button>
              <button onClick={() => scrollTo('faq')} className="hover:text-slate-900 text-slate-600">FAQ</button>
            </nav>
            <div className="hidden md:block">
              <a href="#contact" onClick={(e)=>{e.preventDefault(); scrollTo('contact')}} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#0A2A6E] text-white font-medium shadow-sm hover:shadow transition">
                Get a free audit
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <svg aria-hidden className="w-full h-full" viewBox="0 0 1440 560" preserveAspectRatio="none">
            <defs>
              <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#E8F0FF"/>
                <stop offset="100%" stopColor="#FFFFFF"/>
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#g)"/>
            <path d="M0,520 C240,420 420,520 720,470 C1020,420 1140,500 1440,440 L1440,560 L0,560 Z" fill="#DCE8FF"/>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Grow with clarity. Scale with creativity.
              </h1>
              <p className="mt-4 text-slate-600 text-lg">
                Bluepeak Digital helps brands stand out with data-driven strategy, scroll-stopping content, and campaigns that convert.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" onClick={(e)=>{e.preventDefault(); scrollTo('contact')}} className="px-5 py-3 rounded-2xl bg-[#0A2A6E] text-white font-semibold shadow hover:shadow-md transition">Book a discovery call</a>
                <a href="#services" onClick={(e)=>{e.preventDefault(); scrollTo('services')}} className="px-5 py-3 rounded-2xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50">See services</a>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"/>ROI-focused</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"/>Content that converts</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-indigo-500"/>Made for MENA</div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-white shadow-lg p-6 border border-slate-200">
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    {title:'Social Media Mgmt', num:'+143% reach'},
                    {title:'Content Studio', num:'3x posts/wk'},
                    {title:'Email Marketing', num:'28% avg OR'},
                    {title:'Brand Strategy', num:'Positioning map'},
                    {title:'Ad Campaigns', num:'ROAS 3.1x'},
                    {title:'Consulting', num:'1:1 playbooks'},
                  ].map((c,i)=> (
                    <div key={i} className="rounded-2xl border border-slate-200 p-4 hover:shadow-sm transition">
                      <div className="text-xs uppercase tracking-wider text-slate-500">{c.title}</div>
                      <div className="mt-2 text-lg font-bold text-slate-900">{c.num}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 text-xs text-slate-500">*Sample KPIs shown for illustration.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-10 border-y border-slate-200/70 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-slate-500">
            {['Strategy','Content','Paid','Email','Brand'].map((t,i)=> (
              <div key={i} className="text-sm tracking-wide uppercase">{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Services</h2>
            <p className="mt-3 text-slate-600">Start lean or go all-in. Every package includes strategy, execution, and clear reporting.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                name:'Social Media Management',
                points:['Content calendar','Reels & carousels','Community management','Monthly reports']
              },
              {
                name:'Content & Creative',
                points:['UGC-style production','Copywriting (AR/EN)','Brand photography','Design systems']
              },
              {
                name:'Growth & Performance',
                points:['Meta & TikTok ads','Email/SMS flows','Landing pages','A/B testing']
              }
            ].map((s,i)=> (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
                <h3 className="font-bold text-lg text-slate-900">{s.name}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {s.points.map((p,ii)=> <li key={ii} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#0A2A6E]"/> {p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work / Case Study */}
      <section id="work" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Sample Case Study: Jewelry Brand</h2>
              <p className="mt-3 text-slate-600">Objective: increase conversions & awareness for a handmade jewelry shop. Approach: refreshed brand voice, IG reels + carousels, email welcome flow, and promo landing pages.</p>
              <ul className="mt-6 space-y-2 text-slate-700 text-sm">
                <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500"/> +62% monthly reach</li>
                <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-500"/> 2.4× Reel views</li>
                <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500"/> +18% email revenue in 60 days</li>
              </ul>
              <div className="mt-8">
                <button onClick={()=>scrollTo('contact')} className="px-5 py-3 rounded-2xl bg-slate-900 text-white font-semibold hover:opacity-90">Request full deck</button>
              </div>
            </div>
            <div>
              <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-lg">
                <div className="aspect-video bg-slate-100 flex items-center justify-center">
                  <span className="text-slate-400">(Portfolio preview placeholder)</span>
                </div>
                <div className="p-5 bg-white">
                  <div className="text-sm text-slate-500">Reels • Carousels • Emails • Ads</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">How we work</h2>
          <div className="mt-10 grid md:grid-cols-4 gap-6">
            {[
              {step:'1', title:'Discover', desc:'Audit channels, competitors, positioning, and goals.'},
              {step:'2', title:'Plan', desc:'Strategy + content calendar aligned to KPIs.'},
              {step:'3', title:'Create', desc:'Produce on-brand content tailored for AR/EN audiences.'},
              {step:'4', title:'Grow', desc:'Launch, iterate, and report with clear next steps.'},
            ].map((p,i)=> (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="text-5xl font-black text-[#0A2A6E]">{p.step}</div>
                <h3 className="mt-3 font-bold text-lg text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Plans</h2>
          <p className="mt-3 text-slate-600">Simple, flexible packages. Custom proposals available.</p>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {name:'Starter', price:'$499/mo', features:['2 posts/week','1 reel/month','Monthly report','Email support']},
              {name:'Growth', price:'$899/mo', features:['4 posts/week','3 reels/month','Community mgmt','Biweekly report','Basic ads']},
              {name:'Scale', price:'$1,499/mo', features:['Daily content','5 reels/month','Full community mgmt','Weekly report','Ads management']},
            ].map((tier,i)=> (
              <div key={i} className={`rounded-3xl border p-6 shadow-sm ${i===1? 'border-[#0A2A6E] bg-slate-50' : 'border-slate-200 bg-white'}`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-bold text-lg text-slate-900">{tier.name}</h3>
                  <div className="text-2xl font-extrabold text-slate-900">{tier.price}</div>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {tier.features.map((f,ii)=> <li key={ii} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#0A2A6E]"/> {f}</li>)}
                </ul>
                <div className="mt-6">
                  <button onClick={()=>scrollTo('contact')} className={`w-full px-4 py-2 rounded-2xl font-semibold ${i===1? 'bg-[#0A2A6E] text-white' : 'border border-slate-300 hover:bg-slate-50'}`}>Choose {tier.name}</button>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">Prices are placeholders — adjust to your market (ILS/USD).</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">FAQs</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[
              {q:'Do you work in Arabic and English?', a:'Yes. We create and localize content for AR/EN to fit your audience and platform.'},
              {q:'How fast can we start?', a:'We can kick off within a week after the discovery call and sign-off.'},
              {q:'Can you do one-off projects?', a:'Yes—audits, landing pages, campaigns, or content sprints are available.'},
              {q:'What about ads budget?', a:'Ad spend is billed directly by platforms. We manage setup, creatives, and optimization.'},
            ].map((item,i)=> (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6">
                <h3 className="font-semibold text-slate-900">{item.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Get your free audit</h2>
            <p className="mt-3 text-slate-600">Tell us about your brand and goals. We’ll reply within 24 hours.</p>
          </div>
          <form className="mt-10 grid grid-cols-1 gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input required placeholder="Name" className="px-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A2A6E]"/>
              <input required type="email" placeholder="Email" className="px-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A2A6E]"/>
            </div>
            <input placeholder="Company / Instagram handle" className="px-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A2A6E]"/>
            <textarea rows={5} placeholder="What do you want to achieve in the next 90 days?" className="px-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A2A6E]"/>
            <button type="button" onClick={()=>alert('This is a demo form. Hook it up to Formspree or your backend.')} className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-[#0A2A6E] text-white font-semibold shadow hover:shadow-md">Send</button>
            <p className="text-xs text-slate-500">By submitting, you agree to receive emails from Bluepeak Digital.</p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <svg width="28" height="28" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <rect width="64" height="64" rx="14" fill="#0A2A6E"/>
                <path d="M12 44l12-16 8 10 6-8 14 14H12z" fill="#ffffff"/>
              </svg>
              <span className="font-semibold">Bluepeak Digital</span>
            </div>
            <div className="text-sm text-slate-500">© {new Date().getFullYear()} Bluepeak Digital. All rights reserved.</div>
            <div className="flex items-center gap-4 text-sm">
              <a href="#services" onClick={(e)=>{e.preventDefault(); scrollTo('services')}} className="text-slate-600 hover:text-slate-900">Services</a>
              <a href="#work" onClick={(e)=>{e.preventDefault(); scrollTo('work')}} className="text-slate-600 hover:text-slate-900">Work</a>
              <a href="#contact" onClick={(e)=>{e.preventDefault(); scrollTo('contact')}} className="text-slate-600 hover:text-slate-900">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}