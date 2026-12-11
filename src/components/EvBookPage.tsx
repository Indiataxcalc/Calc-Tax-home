import React, { useState } from 'react';
import { ChevronDown, X, CheckCircle2, Download, FileSpreadsheet, MessageCircle, ArrowRight } from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';
import cover3dImg from '../assets/ev-cover-3d.jpg';
import coverBundleImg from '../assets/ev-cover-bundle.jpg';
import coverFlatImg from '../assets/ev-cover-flat.jpg';
import inside1Img from '../assets/ev-inside-1-index.jpg';
import inside2Img from '../assets/ev-inside-2-budget.jpg';
import inside3Img from '../assets/ev-inside-3-site.jpg';
import inside4Img from '../assets/ev-inside-4-profit.jpg';

const RAZORPAY_URL = 'https://razorpay.me/@sumitroy6066?amount=Wgh2WqgWWdyx7%2BiKKkCs3Q%3D%3D';
const WHATSAPP_URL = 'https://wa.me/919877457943?s=t';

const INSIDE_PAGES = [
  {
    src: inside1Img,
    title: '1. Index & Contents',
    subtitle: '12 Chapters + Bonuses',
    modalTitle: 'Page 3 — Full Table of Contents',
    alt: 'Book Index Page',
  },
  {
    src: inside2Img,
    title: '2. Budget Charts',
    subtitle: '₹3.8L / ₹14.5L / ₹31L',
    modalTitle: 'Page 14 — Capex & Investment Breakdown',
    alt: 'Investment Cost Breakdown Chart',
  },
  {
    src: inside3Img,
    title: '3. Site Case Studies',
    subtitle: 'Location & Footfall',
    modalTitle: 'Page 24 — Site Layout & Amenities',
    alt: 'EV Station Site Illustration',
  },
  {
    src: inside4Img,
    title: '4. Profit & Payback',
    subtitle: '36-Month Cash Flow',
    modalTitle: 'Page 38 — Monthly Profit & Cash Flow',
    alt: 'Monthly Profit and Cash Flow Chart',
  },
];

const CHAPTER_PARTS = [
  {
    kicker: 'Part I • Pages 4–22',
    title: 'Foundations, Chargers & Power Supply',
    highlight: false,
    defaultOpen: true,
    items: [
      {
        lead: 'Intro — Why Planning Beats Hype:',
        text: 'Avoiding sales pitches and building on real Indian unit economics.',
      },
      {
        lead: 'Ch 1 — Business Basics:',
        text: 'Private vs. Semi-restricted vs. Public stations, UPI/CMS billing, and 4 Indian models.',
      },
      {
        lead: 'Ch 2 — Charger Types & Compatibility:',
        text: 'AC (3.3–22 kW) vs. DC (30–120 kW) and car BMS/OBC charging limits.',
      },
      {
        lead: 'Ch 3 — Project Cost & Investment:',
        text: 'Detailed ₹3.8L, ₹14.5L & ₹31L budgets, hidden costs, and quote decoding.',
      },
      {
        lead: 'Ch 4 — 3-Phase Power & Load Sanction:',
        text: 'Connected load math, DISCOM application steps, earthing, and solar reality.',
      },
    ],
  },
  {
    kicker: 'Part II • Pages 23–35',
    title: 'Site Selection, Rules & Partners',
    highlight: false,
    defaultOpen: true,
    items: [
      {
        lead: 'Ch 5 — Land & Site Feasibility:',
        text: 'Highways, malls, RWAs, and fleet hubs—turning radius and demand validation.',
      },
      {
        lead: 'Ch 6 — Permissions & Govt Rules:',
        text: 'MoP Sept 2024 guidelines, state NOCs, OMC tenders, and PM E-DRIVE rules.',
      },
      {
        lead: 'Ch 7 — Installation & Commissioning:',
        text: 'Civil pads, bollards, earthing tests, monsoon protection, and vendor SLAs.',
      },
      {
        lead: 'Ch 8 — Vendors, CPOs & Partnerships:',
        text: 'Buy-and-operate vs. CPO franchise, 10 vendor questions, and lease clauses.',
      },
    ],
  },
  {
    kicker: 'Part III • Pages 36–47',
    title: 'Money Math, Risks & Launch Roadmap',
    highlight: false,
    defaultOpen: false,
    items: [
      {
        lead: 'Ch 9 — Revenue & Break-Even Math:',
        text: 'Fixed vs. variable costs, Conservative/Base/Optimistic scenarios, and GST note.',
      },
      {
        lead: 'Ch 10 — Finance & Bank DPR:',
        text: 'Lender-ready project report structure, bank loans, and verifying govt schemes.',
      },
      {
        lead: 'Ch 11 — Mistakes & Troubleshooting:',
        text: '6 costly beginner traps and practical post-launch fixes.',
      },
      {
        lead: 'Ch 12 — 30-Day Launch Roadmap:',
        text: 'Week-by-week action checklist from site shortlist to opening day.',
      },
    ],
  },
  {
    kicker: 'Part IV • Pages 48–58 + Excel Pack',
    title: '8 Bonuses + 7 Templates + Beginner Q&A',
    highlight: true,
    defaultOpen: false,
    items: [
      {
        lead: '8 Actionable Bonuses:',
        text: 'Investment Calculator, 3-Phase Checklist, Land Scorecard, Vendor Sheet, Sample DPR, Permission Tracker, Landowner Checklist, and 30-Day Marketing Kit.',
      },
      {
        lead: '7 Editable Excel Templates (.xlsx):',
        text: 'Auto-calculating Project Cost, Load Estimation, Site Scoring, Vendor Matrix, Unit Economics, Permission Tracker & Commissioning Sign-Off.',
      },
      {
        lead: '12 Honest Q&As + Official Sources:',
        text: 'Direct MoP, PM E-DRIVE, and BEE links.',
      },
    ],
  },
];

const FAQS = [
  {
    q: '1. How will I receive the eBook & Excel templates after paying ₹349?',
    a: 'Immediately after your Razorpay payment succeeds, you are redirected to our Thank You page where you can download both the 58-page PDF eBook and the 7-tab Excel templates file.',
  },
  {
    q: '2. Can I read it on mobile and print the 7 templates?',
    a: 'Yes! The PDF uses large 12.5pt+ fonts for comfortable smartphone reading, and you also get a separate .xlsx Excel workbook with auto-calculating formulas.',
  },
  {
    q: '3. Are the rules, tariffs, and costs specific to India?',
    a: '100% India-specific. Every chapter covers Ministry of Power (Sept 2024) guidelines, PM E-DRIVE, state DISCOM 3-phase connections, UPI payments, and real ₹/kWh economics.',
  },
  {
    q: '4. Do I need an engineering or electrical background?',
    a: 'Not at all. Everything—from kW vs. kWh to earthing pits and vendor quotes—is explained in plain, beginner-friendly English with worked examples.',
  },
  {
    q: '5. What if my payment deducts or I need help downloading?',
    a: 'Just tap the WhatsApp Help button below with your payment screenshot or email ID—we will send your files directly on WhatsApp.',
  },
];

const LEGAL_COPY: Record<string, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'We collect only your name, email, and phone number during Razorpay checkout to deliver your eBook PDF and Excel templates. Your information is never sold or shared.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'This 58-page eBook and 7 Excel templates are licensed for personal and single-business planning use only. Unauthorized sharing or reselling is prohibited.',
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    body: 'Since this is an instant digital download (PDF + Excel), all sales are final and non-refundable once delivered. For any technical issue, contact us on WhatsApp within 48 hours.',
  },
  contact: {
    title: 'Contact Us',
    body: 'For order or download support, message us on WhatsApp (+91-9877457943) or email sumitroy2110@gmail.com (Mon–Sat, 10 AM – 7 PM IST).',
  },
};

export const EvBookPage: React.FC = () => {
  const [openParts, setOpenParts] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [zoomItem, setZoomItem] = useState<{ src: string; title: string } | null>(null);
  const [legalKey, setLegalKey] = useState<string | null>(null);

  const togglePart = (idx: number) => {
    setOpenParts((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="bg-white text-slate-800 pb-20 md:pb-0">
      {/* Top Launch Offer Bar */}
      <div className="bg-gradient-to-r from-[#0B3334] via-[#104A4B] to-[#0B3334] text-white text-center px-4 py-2.5 text-xs sm:text-[13px] font-semibold">
        <span className="inline-block bg-amber-400 text-slate-900 font-extrabold text-[10.5px] px-2 py-0.5 rounded-full mr-2 align-middle">
          FIRST 50 OFFER
        </span>
        Get Complete 58-Page eBook + 7 Excel Templates at <strong>₹349</strong> (Actual ₹999 • ₹499 after 50 copies)
      </div>

      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-[#EFF7F4] to-white py-8 md:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] gap-7 md:gap-10 items-center">
          <div>
            <div className="inline-block bg-emerald-100 text-[#0B3334] border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full mb-3">
              58-Page Complete Guide • MoP 2024 &amp; PM E-DRIVE
            </div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B3334] leading-tight tracking-tight mb-3">
              Start Your EV Charging Station Business in India Without Costly Mistakes
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mb-5 leading-relaxed">
              Understand every Rupee cost, DISCOM 3-phase load rule, site permission, and monthly profit formula in
              plain, easy English before you invest.
            </p>

            <div className="bg-white border-2 border-emerald-200 rounded-2xl p-4 sm:p-5 shadow-lg shadow-emerald-950/5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="bg-amber-100 text-amber-800 text-[11px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                  ⚡ First 50 Buyers Only
                </span>
                <span className="text-xs font-bold text-red-600">After 50 Copies: ₹499</span>
              </div>

              <div className="flex items-baseline justify-between mb-3.5">
                <div className="flex items-baseline flex-wrap gap-2">
                  <span className="text-3xl font-extrabold text-[#0B3334]">₹349</span>
                  <span className="text-sm text-slate-400 line-through font-semibold">₹999</span>
                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full">
                    65% OFF (Save ₹650)
                  </span>
                </div>
                <div className="text-right text-xs text-slate-600 font-semibold leading-tight">
                  58-Page PDF
                  <br />+ 7 Excel Sheets
                </div>
              </div>

              <a
                href={RAZORPAY_URL}
                className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl text-base font-extrabold text-white bg-gradient-to-r from-[#0B3334] to-[#135A5B] shadow-md hover:opacity-95 transition-opacity"
              >
                <span>Download Now for ₹349</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-center text-xs text-slate-500 mt-2.5 font-medium">
                Instant PDF &amp; Excel Download • UPI / Card via Razorpay
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-[#F6F5F0]">
            <img
              src={cover3dImg}
              alt="How to Start an EV Charging Station Business in India eBook"
              width={900}
              height={900}
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      {/* 2. KEY HIGHLIGHTS */}
      <section className="py-10 md:py-14 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600 mb-1">
            Why Investors Love This Guide
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3334] mb-2">
            What You&apos;ll Master Inside
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Everything explained step by step for Indian entrepreneurs—no confusing engineering jargon.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#0B3334] font-extrabold text-sm flex items-center justify-center shrink-0">
                01
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
                  Real Project Budgets (₹3.8L to ₹31L)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Complete cost breakdown for Small AC Hub (2×7.4 kW), Medium Hybrid (30 kW DC), and Highway Hub—plus
                  hidden vendor charges.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-900 font-extrabold text-sm flex items-center justify-center shrink-0">
                02
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
                  DISCOM 3-Phase Load &amp; MoP 2024
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Exact steps for LT/HT load sanction, single-part EV tariffs, de-licensed station rules, and honest PM
                  E-DRIVE subsidy reality.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 text-[#0B3334] font-extrabold text-sm flex items-center justify-center shrink-0">
                03
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
                  Monthly Profit &amp; Break-Even Cars/Day
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Calculate exact daily kWh needed to break even, per-unit margins, and 36-month cumulative payback
                  timelines.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-900 font-extrabold text-sm flex items-center justify-center shrink-0">
                04
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
                  8 Bonuses + 7 Editable Excel Templates
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Ready-to-fill Cost Sheet, Vendor Quote Matrix, Bank DPR Outline, Landowner Checklist, and 30-Day
                  Launch Plan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INSIDE THE BOOK GALLERY */}
      <section className="py-10 md:py-14 bg-[#F3F8F6] border-y border-emerald-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600 mb-1">Real Inside Pages</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3334] mb-2">
            Peek Inside the 58-Page eBook
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Tap any page below to zoom in and inspect the clear fonts, real Indian budgets, and profit charts.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {INSIDE_PAGES.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setZoomItem({ src: item.src, title: item.modalTitle })}
                className="bg-white border border-slate-300 rounded-xl p-2 text-left hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  width={900}
                  height={1273}
                  className="w-full h-auto rounded-lg border border-slate-100"
                />
                <div className="text-xs font-bold text-[#0B3334] mt-2">{item.title}</div>
                <div className="text-[11px] text-slate-500">{item.subtitle}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DETAILED BOOK CONTENTS */}
      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600 mb-1">
            Complete Chapter-by-Chapter Breakdown
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3334] mb-2">
            Everything Covered Inside the Book
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Tap any part to see all 12 chapters, 8 bonus toolkits, and 7 working templates included.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {CHAPTER_PARTS.map((part, idx) => {
              const isOpen = Boolean(openParts[idx]);
              return (
                <div
                  key={part.kicker}
                  className={`rounded-xl border overflow-hidden ${
                    part.highlight ? 'border-amber-300 bg-amber-50/70' : 'border-slate-300 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => togglePart(idx)}
                    aria-expanded={isOpen}
                    className={`w-full px-4 py-3.5 flex items-center justify-between text-left gap-3 ${
                      part.highlight ? 'bg-amber-100/80' : 'bg-[#F5F9F8]'
                    }`}
                  >
                    <div>
                      <span className="block text-[10.5px] font-extrabold uppercase text-amber-700">{part.kicker}</span>
                      <span className="text-sm font-extrabold text-[#0B3334]">{part.title}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                      <ul className="list-disc pl-4 space-y-2">
                        {part.items.map((it) => (
                          <li key={it.lead}>
                            <strong>{it.lead}</strong> {it.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BUNDLE SHOWCASE */}
      <section className="py-10 md:py-14 bg-gradient-to-br from-[#0B3334] via-[#104647] to-[#082627] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-9 items-center">
          <div className="rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-[#F6F5F0]">
            <img
              src={coverBundleImg}
              alt="EV Charging Business eBook and Tablet Bundle"
              loading="lazy"
              width={900}
              height={675}
              className="w-full h-auto block"
            />
          </div>
          <div>
            <span className="inline-block bg-amber-400 text-slate-900 font-extrabold text-[11px] px-3 py-1 rounded-full mb-3">
              ACTUAL PRICE ₹999 • FIRST 50: ₹349 (THEN ₹499)
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-4">
              Who Should Grab This Complete Toolkit?
            </h2>
            <ul className="space-y-2.5 text-sm mb-6">
              <li className="flex items-start gap-2.5">
                <span className="text-amber-400 font-extrabold">✓</span>
                <span>Commercial plot, highway dhaba, hotel, or mall owners</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-amber-400 font-extrabold">✓</span>
                <span>First-time investors evaluating ₹4L to ₹30L EV projects</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-amber-400 font-extrabold">✓</span>
                <span>Petrol pump dealers &amp; commercial fleet operators</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-amber-400 font-extrabold">✓</span>
                <span>Anyone wanting honest Indian numbers before paying a vendor</span>
              </li>
            </ul>
            <a
              href={RAZORPAY_URL}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl text-sm sm:text-base font-extrabold bg-amber-400 text-slate-900 shadow-lg hover:bg-amber-300 transition-colors"
            >
              <span>Lock In ₹349 Price Before Next Batch (₹499)</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. 5 FAQs */}
      <section className="py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600 mb-1">Got Questions?</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3334] mb-5">
            Frequently Asked Questions
          </h2>

          <div className="space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border border-slate-300 rounded-xl bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between text-left gap-3 bg-white hover:bg-slate-50"
                  >
                    <span className="text-sm font-extrabold text-[#0B3334]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA + WHATSAPP SUPPORT */}
      <section className="py-10 md:py-14 bg-[#F3F8F6] border-t border-emerald-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-emerald-200 rounded-2xl p-5 sm:p-7 shadow-md grid grid-cols-1 md:grid-cols-[0.4fr_1fr] gap-6 items-center">
            <div className="max-w-[190px] mx-auto rounded-xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src={coverFlatImg}
                alt="EV Charging Business in India Cover"
                loading="lazy"
                width={700}
                height={1050}
                className="w-full h-auto block"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600 mb-1">
                Actual Price ₹999 • First 50 Offer: ₹349 (After 50 Copies: ₹499)
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3334] mb-2">
                Ready to Plan Your EV Station the Smart Way?
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Download the complete 58-page eBook + 8 Bonuses + 7 Editable Excel Templates now, or message us on
                WhatsApp if you need any help.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={RAZORPAY_URL}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-[#0B3334] to-[#135A5B] shadow-md hover:opacity-95"
                >
                  Buy Now — ₹349
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm sm:text-base font-extrabold text-white bg-[#25D366] shadow-md hover:opacity-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Help</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-slate-500">
            <p>Educational guide for Indian EV entrepreneurs. Budgets &amp; monthly profits are illustrative examples.</p>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {Object.entries(LEGAL_COPY).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLegalKey(key)}
                  className="text-[#0B3334] font-bold hover:underline"
                >
                  {val.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-slate-300 px-4 py-2.5 flex items-center justify-between gap-3 z-40">
        <div>
          <div className="text-[11px] text-slate-500">
            <span className="line-through">₹999</span>
            <span className="bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.5 rounded ml-1 text-[10px]">
              FIRST 50
            </span>
          </div>
          <div className="text-lg font-extrabold text-[#0B3334] leading-tight">
            ₹349 <span className="text-[11px] text-emerald-600 font-bold">PDF + Excel</span>
          </div>
        </div>
        <a
          href={RAZORPAY_URL}
          className="px-5 py-2.5 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-[#0B3334] to-[#135A5B] shadow-md"
        >
          Buy Now — ₹349
        </a>
      </div>

      {/* Zoom Modal */}
      {zoomItem && (
        <div
          className="fixed inset-0 bg-slate-900/75 z-50 flex items-center justify-center p-4"
          onClick={() => setZoomItem(null)}
        >
          <div
            className="bg-white w-full max-w-md rounded-2xl p-4 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
              <h3 className="text-sm font-extrabold text-[#0B3334]">{zoomItem.title}</h3>
              <button
                type="button"
                onClick={() => setZoomItem(null)}
                aria-label="Close preview"
                className="p-1 text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomItem.src}
              alt={zoomItem.title}
              className="w-full h-auto rounded-lg border border-slate-200"
            />
          </div>
        </div>
      )}

      {/* Legal Modal */}
      {legalKey && LEGAL_COPY[legalKey] && (
        <div
          className="fixed inset-0 bg-slate-900/75 z-50 flex items-center justify-center p-4"
          onClick={() => setLegalKey(null)}
        >
          <div
            className="bg-white w-full max-w-md rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
              <h3 className="text-base font-extrabold text-[#0B3334]">{LEGAL_COPY[legalKey].title}</h3>
              <button
                type="button"
                onClick={() => setLegalKey(null)}
                aria-label="Close modal"
                className="p-1 text-slate-500 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{LEGAL_COPY[legalKey].body}</p>
          </div>
        </div>
      )}
    </div>
  );
};

interface EvBookThankYouProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

export const EvBookThankYouPage: React.FC<EvBookThankYouProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#EFF7F4] py-10 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-emerald-200">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full mb-2.5">
            Payment Successful
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3334] mb-2">
            Thank You for Your Purchase!
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Your complete EV Charging Station Business bundle is ready to download below.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-[0.38fr_0.62fr] gap-5 items-center mb-5">
          <div className="max-w-[170px] mx-auto rounded-xl overflow-hidden border border-slate-300">
            <img
              src={cover3dImg}
              alt="EV Charging Business eBook"
              className="w-full h-auto block"
            />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-amber-700 uppercase mb-1">Your Instant Downloads</div>
            <div className="text-base font-extrabold text-[#0B3334] mb-3">
              Complete 58-Page eBook + 7 Excel Templates
            </div>
            <a
              href="/assets/EV_Charging_Business_in_India_eBook.pdf"
              download
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-[#0B3334] to-[#135A5B] mb-2.5 hover:opacity-95"
            >
              <Download className="w-4 h-4" />
              <span>Download 58-Page eBook (PDF)</span>
            </a>
            <a
              href="/assets/EV_Charging_Business_7_Working_Templates.xlsx"
              download
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-extrabold text-amber-900 bg-amber-100 border border-amber-300 hover:bg-amber-200/70"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Download 7 Excel Templates (.xlsx)</span>
            </a>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <h2 className="text-sm font-bold text-[#0B3334] mb-1">Need Help Opening or Downloading?</h2>
          <p className="text-xs text-slate-600 mb-3">
            If your download doesn&apos;t start automatically, message us on WhatsApp with your payment screenshot.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl hover:opacity-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Get Instant Help on WhatsApp</span>
          </a>
        </div>

        <div className="mt-5 text-center">
          <a
            href="/ev-book"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onNavigate('/ev-book');
            }}
            className="text-xs font-semibold text-violet-700 hover:underline"
          >
            ← Back to EV Book Page
          </a>
        </div>
      </div>
    </div>
  );
};
