import BrowserFrame from './BrowserFrame'
import { Check, Pill, Droplets, Camera, Search, Bell } from 'lucide-react'

/* ───────────── Clinic (hero) ───────────── */
export function ClinicMockup() {
  return (
    <BrowserFrame url="fernhillclinic.example" label="Concept mockup of a local clinic website">
      <div className="h-full bg-[#eef1dc] p-8">
        <div className="flex items-center justify-between text-[11px] font-bold text-forest">
          <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded-full bg-olive" />Fernhill Clinic</span>
          <span className="flex gap-5 text-forest/60"><span>Doctors</span><span>Services</span><span>Visit</span></span>
          <span className="rounded-full bg-forest px-3 py-1.5 text-[10px] text-paper">Book a visit</span>
        </div>
        <div className="mt-10 grid grid-cols-[1.15fr_1fr] gap-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-olive">Family healthcare</p>
            <h4 className="mt-3 text-[40px] font-extrabold leading-[0.98] tracking-tight text-forest">Care that listens first.</h4>
            <p className="mt-4 max-w-[250px] text-[12px] leading-relaxed text-forest/65">Same-week appointments, clear answers, and a team that remembers your name.</p>
            <div className="mt-6 flex gap-2">
              <span className="rounded-full bg-olive px-4 py-2 text-[11px] font-bold text-paper">Book a visit</span>
              <span className="rounded-full border border-forest/25 px-4 py-2 text-[11px] font-bold text-forest">Our doctors</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-t-[999px] rounded-b-3xl bg-sage" />
            <div className="absolute inset-x-8 bottom-0 top-10 rounded-t-[999px] bg-pale" />
            <div className="absolute -left-6 bottom-6 w-40 rounded-2xl bg-white p-3 shadow-xl">
              <p className="text-[9px] font-bold text-forest/50">Next available</p>
              <p className="mt-1 text-[13px] font-extrabold text-forest">Tue, 10:30 AM</p>
              <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-olive"><Check className="h-3 w-3" />General check-up</div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

/* ───────────── Boutique ───────────── */
export function BoutiqueMockup() {
  const items = [
    { n: 'Linen Shirt', p: '₹3,200', c: 'bg-[#c9cf9a]', s: 'rounded-t-[60px]' },
    { n: 'Wrap Skirt', p: '₹2,800', c: 'bg-forest', s: 'rounded-[28px]' },
    { n: 'Tote Bag', p: '₹1,900', c: 'bg-[#e7e2d3]', s: 'rounded-b-[60px]' },
  ]
  return (
    <BrowserFrame url="ateliermaren.example" label="Concept mockup of a boutique fashion website">
      <div className="h-full bg-[#f4f1e8] p-8">
        <div className="flex items-center justify-between text-[11px] font-bold tracking-wide text-forest">
          <span className="text-[15px] font-extrabold tracking-tight">Atelier Maren</span>
          <span className="flex gap-5 text-forest/60"><span>New in</span><span>Lookbook</span><span>Journal</span></span>
          <span>Bag (0)</span>
        </div>
        <div className="mt-8 grid grid-cols-[1fr_1.2fr] gap-6">
          <div className="flex flex-col justify-center">
            <p className="text-[10px] font-bold uppercase tracking-widest text-olive">Autumn collection</p>
            <h4 className="mt-3 text-[44px] font-extrabold leading-[0.95] tracking-tighter text-forest">Quiet<br />clothes.</h4>
            <span className="mt-6 w-fit rounded-full bg-forest px-5 py-2.5 text-[11px] font-bold text-paper">Shop the edit</span>
          </div>
          <div className="relative h-[240px] overflow-hidden rounded-[28px] bg-sage">
            <div className="absolute -bottom-10 left-8 h-56 w-36 rounded-t-full bg-pale" />
            <div className="absolute -right-6 top-6 h-44 w-44 rounded-full bg-olive" />
            <div className="absolute bottom-0 right-10 h-40 w-24 rounded-t-[50px] bg-forest" />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-4">
          {items.map((i) => (
            <div key={i.n} className="flex items-center gap-3">
              <div className={`h-12 w-12 shrink-0 ${i.c} ${i.s}`} />
              <div><p className="text-[11px] font-extrabold text-forest">{i.n}</p><p className="text-[10px] font-semibold text-forest/55">{i.p}</p></div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  )
}

/* ───────────── Creative service (hero) ───────────── */
export function CreativeMockup() {
  return (
    <BrowserFrame url="loomandlantern.example" label="Concept mockup of a creative photography studio website">
      <div className="h-full bg-forest p-8 text-paper">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="flex items-center gap-1.5"><Camera className="h-4 w-4 text-pale" />Loom &amp; Lantern</span>
          <span className="flex gap-5 text-paper/60"><span>Portfolio</span><span>Packages</span><span>Contact</span></span>
        </div>
        <h4 className="mt-9 max-w-[420px] text-[46px] font-extrabold leading-[0.95] tracking-tighter">Stories, framed with care.</h4>
        <div className="mt-8 grid grid-cols-4 gap-3">
          <div className="col-span-2 h-[150px] rounded-3xl bg-sage" />
          <div className="h-[150px] rounded-[999px] bg-pale" />
          <div className="h-[150px] rounded-3xl bg-olive" />
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="rounded-full bg-pale px-4 py-2 text-[11px] font-bold text-forest">View packages</span>
          <span className="text-[10px] font-semibold text-paper/50">Weddings · Portraits · Brands</span>
        </div>
      </div>
    </BrowserFrame>
  )
}

/* ───────────── MediMate dashboard ───────────── */
export function MediMateMockup() {
  const doses = [
    { t: '08:00', n: 'Metformin 500 mg', d: true },
    { t: '13:00', n: 'Vitamin D3', d: true },
    { t: '20:00', n: 'Atorvastatin 10 mg', d: false },
  ]
  const bars = [60, 85, 70, 95, 80, 100, 55]
  return (
    <BrowserFrame url="MediMate · local demo" label="Illustrative cover artwork for the MediMate medication dashboard demo">
      <div className="flex h-full bg-[#f3f4e8]">
        <aside className="flex w-[150px] flex-col gap-2 bg-forest p-5 text-[11px] font-bold text-paper/70">
          <span className="mb-5 flex items-center gap-1.5 text-[13px] font-extrabold text-paper"><Pill className="h-4 w-4 text-pale" />MediMate</span>
          <span className="rounded-lg bg-olive px-3 py-2 text-paper">Today</span>
          <span className="px-3 py-2">Medicines</span><span className="px-3 py-2">Refills</span><span className="px-3 py-2">Reports</span>
        </aside>
        <div className="flex-1 p-6">
          <div className="flex items-center justify-between">
            <div><p className="text-[10px] font-bold uppercase tracking-widest text-olive">Good morning</p><h4 className="text-[22px] font-extrabold tracking-tight text-forest">Today's schedule</h4></div>
            <div className="flex gap-2 text-forest/60"><Search className="h-4 w-4" /><Bell className="h-4 w-4" /></div>
          </div>
          <div className="mt-4 grid grid-cols-[1.3fr_1fr] gap-4">
            <div className="space-y-2.5">
              {doses.map((d) => (
                <div key={d.n} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                  <span className={`grid h-7 w-7 place-items-center rounded-full ${d.d ? 'bg-olive text-paper' : 'border-2 border-sage'}`}>{d.d && <Check className="h-3.5 w-3.5" />}</span>
                  <div className="flex-1"><p className="text-[12px] font-extrabold text-forest">{d.n}</p><p className="text-[10px] font-semibold text-forest/50">{d.t} · after food</p></div>
                  <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${d.d ? 'bg-pale text-olive' : 'bg-forest text-paper'}`}>{d.d ? 'Taken' : 'Upcoming'}</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[10px] font-bold text-forest/50">Weekly adherence</p>
              <div className="mt-3 flex h-[88px] items-end gap-1.5">
                {bars.map((h, i) => <div key={i} className={`flex-1 rounded-t-md ${i === 5 ? 'bg-olive' : 'bg-pale'}`} style={{ height: `${h}%` }} />)}
              </div>
              <div className="mt-2 flex justify-between text-[8px] font-bold text-forest/40">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-pale p-3.5">
            <div className="flex items-center gap-2.5 text-[11px] font-extrabold text-forest"><Droplets className="h-4 w-4 text-olive" />Atorvastatin refill due in 6 days</div>
            <span className="rounded-full bg-forest px-3 py-1.5 text-[10px] font-bold text-paper">Reorder</span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

export function BlockEstateMockup() {
  const properties = [
    { name: 'Residential', tone: 'bg-[#8ea9ff]' },
    { name: 'Commercial', tone: 'bg-[#b2a1ff]' },
    { name: 'Mixed use', tone: 'bg-[#85d7bd]' },
  ]

  return (
    <BrowserFrame url="BlockEstate · portfolio" label="Illustrative cover artwork for the BlockEstate property platform prototype">
      <div className="h-full bg-[#f2f2fa] p-7 text-[#17182c]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[14px] font-extrabold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#27284a] text-[12px] text-white">B</span>BlockEstate</span>
          <div className="flex items-center gap-5 text-[10px] font-bold text-[#65667d]"><span>Explore</span><span>Portfolio</span><span className="rounded-full bg-[#27284a] px-4 py-2 text-white">Prototype</span></div>
        </div>
        <div className="mt-7 grid grid-cols-[1.05fr_0.95fr] gap-4">
          <div className="relative overflow-hidden rounded-[24px] bg-[#17182c] p-6 text-white">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#c5bdff]">Property investment · prototype</span>
            <h4 className="mt-4 max-w-[330px] text-[35px] font-extrabold leading-[1.02] tracking-tight">A new perspective on property ownership.</h4>
            <p className="mt-3 max-w-[270px] text-[11px] leading-relaxed text-white/65">Explore property listings and portfolio tools in a tokenization concept.</p>
            <div className="absolute -bottom-16 -right-2 flex h-48 w-52 items-end gap-2 opacity-70" aria-hidden="true">
              <span className="h-28 w-12 rounded-t-lg bg-[#454675]" />
              <span className="h-40 w-14 rounded-t-lg bg-[#6264a1]" />
              <span className="h-32 w-12 rounded-t-lg bg-[#8585c6]" />
              <span className="h-24 w-10 rounded-t-lg bg-[#b0a4ff]" />
            </div>
          </div>
          <div className="rounded-[24px] border border-[#e1e1eb] bg-white p-5">
            <div className="flex items-center justify-between"><p className="text-[12px] font-extrabold">Portfolio overview</p><span className="rounded-full bg-[#f0efff] px-2.5 py-1 text-[9px] font-bold text-[#5b56a6]">Preview</span></div>
            <div className="mt-5 flex h-[112px] items-end gap-2 rounded-2xl bg-[#f7f6fc] px-4 pb-4 pt-3">
              {[36, 54, 42, 72, 60, 84, 66, 94, 76].map((height, i) => <span key={i} className={`flex-1 rounded-t-md ${i === 7 ? 'bg-[#756de0]' : 'bg-[#d7d4f5]'}`} style={{ height: `${height}%` }} />)}
            </div>
            <div className="mt-4 space-y-3">
              {properties.map((property) => (
                <div key={property.name} className="flex items-center gap-3">
                  <span className={`h-8 w-8 rounded-xl ${property.tone}`} />
                  <span className="flex-1 text-[10px] font-bold text-[#42435a]">{property.name}</span>
                  <span className="h-2 w-14 rounded-full bg-[#ececf3]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

export function FutureMeMockup() {
  return (
    <BrowserFrame url="FutureMe AI · scenario explorer" label="Illustrative cover artwork for the FutureMe AI life-planning simulator">
      <div className="h-full bg-[#111827] p-7 text-white">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[14px] font-extrabold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#fb7185] to-[#f59e0b] text-[12px]">F</span>FutureMe <span className="text-[#fb9a83]">AI</span></span>
          <div className="flex items-center gap-5 text-[10px] font-semibold text-white/55"><span>Overview</span><span>Scenarios</span><span>Insights</span></div>
        </div>
        <div className="mt-7 grid grid-cols-[0.9fr_1.1fr] gap-5">
          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full border border-[#fb9a83]/30 bg-[#fb9a83]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#ffb19b]">Scenario simulator</span>
            <h4 className="mt-4 text-[36px] font-extrabold leading-[1.02] tracking-tight">Explore the paths ahead.</h4>
            <p className="mt-3 max-w-[240px] text-[11px] leading-relaxed text-white/60">Adjust life factors and compare possible long-term scenarios.</p>
            <div className="mt-5 flex gap-2">
              {['Career', 'Finance', 'Wellbeing'].map((label, i) => <span key={label} className={`rounded-full px-3 py-1.5 text-[9px] font-bold ${i === 0 ? 'bg-[#fb9a83] text-[#231b24]' : 'bg-white/10 text-white/70'}`}>{label}</span>)}
            </div>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-[#1c2535] p-5">
            <div className="flex items-center justify-between"><div><p className="text-[12px] font-extrabold">Scenario outlook</p><p className="mt-1 text-[9px] text-white/45">Illustrative projections</p></div><span className="rounded-full bg-white/10 px-3 py-1.5 text-[9px] font-bold text-white/70">20 years</span></div>
            <svg viewBox="0 0 360 170" className="mt-4 h-[158px] w-full" aria-hidden="true">
              {[28, 68, 108, 148].map((y) => <line key={y} x1="20" x2="348" y1={y} y2={y} stroke="rgba(255,255,255,.1)" strokeDasharray="4 5" />)}
              <path d="M20 138 C75 128 90 112 135 118 S205 94 240 80 S302 54 348 34" fill="none" stroke="#fb9a83" strokeWidth="4" strokeLinecap="round" />
              <path d="M20 138 C70 132 95 120 135 126 S205 112 240 100 S300 84 348 74" fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
              <path d="M20 138 C70 135 96 130 135 134 S205 128 240 122 S300 112 348 105" fill="none" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" />
              <circle cx="348" cy="34" r="5" fill="#fb9a83" />
              <circle cx="348" cy="74" r="5" fill="#a78bfa" />
              <circle cx="348" cy="105" r="5" fill="#6ee7b7" />
            </svg>
            <div className="flex justify-between text-[8px] font-semibold text-white/40"><span>Now</span><span>5 years</span><span>10 years</span><span>20 years</span></div>
          </div>
        </div>
        <p className="mt-4 text-right text-[9px] font-medium text-white/35">For exploration and planning · not a prediction</p>
      </div>
    </BrowserFrame>
  )
}

export function EduQueryMockup() {
  return (
    <BrowserFrame url="EduQuery AI · data explorer" label="Illustrative cover artwork for the EduQuery AI CSV data explorer">
      <div className="h-full bg-[#101927] p-7 text-white">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[14px] font-extrabold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#4c8dff] to-[#28c6d6] text-[12px]">E</span>EduQuery <span className="text-[#54c4e6]">AI</span></span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[9px] font-semibold text-white/65">Upload CSV</span>
        </div>
        <div className="mt-6 grid grid-cols-[0.9fr_1.1fr] gap-4">
          <div className="flex flex-col gap-3">
            <div className="rounded-[20px] border border-white/10 bg-[#182538] p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#69c5df]">Ask your data</p>
              <p className="mt-3 text-[15px] font-bold leading-snug">Which categories are growing fastest?</p>
              <span className="mt-4 inline-flex rounded-lg bg-gradient-to-r from-[#4c8dff] to-[#28c6d6] px-4 py-2 text-[9px] font-extrabold">Generate insight <span className="ml-2">↗</span></span>
            </div>
            <div className="flex-1 rounded-[20px] border border-white/10 bg-[#182538] p-4">
              <div className="flex items-center justify-between"><p className="text-[10px] font-extrabold">Dataset schema</p><span className="text-[8px] text-white/40">CSV ready</span></div>
              <div className="mt-3 space-y-2.5">
                {['category · text', 'month · date', 'total · number'].map((row, i) => <div key={row} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2"><span className={`h-1.5 w-1.5 rounded-full ${['bg-[#63d4bb]', 'bg-[#66b5ff]', 'bg-[#f5b46b]'][i]}`} /><span className="text-[9px] font-semibold text-white/65">{row}</span></div>)}
              </div>
            </div>
          </div>
          <div className="rounded-[20px] border border-white/10 bg-[#182538] p-5">
            <div className="flex items-center justify-between"><div><p className="text-[11px] font-extrabold">Result overview</p><p className="mt-1 text-[9px] text-white/40">Generated from your question</p></div><span className="rounded-full bg-[#63d4bb]/10 px-2.5 py-1 text-[8px] font-bold text-[#63d4bb]">INSIGHT</span></div>
            <div className="mt-6 flex h-[150px] items-end gap-3 border-b border-l border-white/10 px-3 pb-0">
              {[42, 68, 52, 83, 61, 95, 74, 100].map((height, i) => <span key={i} className={`flex-1 rounded-t-md ${i === 7 ? 'bg-[#55c4d5]' : 'bg-[#4773bd]'}`} style={{ height: `${height}%` }} />)}
            </div>
            <div className="mt-2 flex justify-between text-[8px] font-semibold text-white/35"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span></div>
            <div className="mt-4 rounded-xl bg-[#101927] px-3 py-2.5 text-[9px] leading-relaxed text-white/60">Summaries, charts, and tables help make uploaded data easier to explore.</div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

export function ElectionMockup() {
  return (
    <BrowserFrame url="Election Education Platform · dashboard" label="Screenshot from the Election Education Platform GitHub repository">
      <div className="relative h-full bg-[#080b14]">
        <img
          src="/project-covers/election-dashboard.jpeg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-[#111827]/85 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.15em] text-white/80">
          Repository screenshot
        </span>
      </div>
    </BrowserFrame>
  )
}
