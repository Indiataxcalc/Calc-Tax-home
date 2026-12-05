import React, { useState } from 'react';
import { ArrowLeft, BookOpen, ChevronDown, Info } from 'lucide-react';
import { CLUSTER_ARTICLES, FY2627_TDS_TABLE } from '../data/seoContent';
import { CalculatorWorkspace } from './CalculatorWorkspace';
import { CalculatorTab, TdsSubTab } from './Header';
import { EpfWithdrawalGuideArticle } from './EpfWithdrawalGuideArticle';
import { LegalAndInfoPages } from './LegalAndInfoPages';

interface SubPagesProps {
  path: string;
  activeTab: CalculatorTab;
  onTabChange: (tab: CalculatorTab) => void;
  tdsSubTab: TdsSubTab;
  onTdsSubTabChange: (sub: TdsSubTab) => void;
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const NEW_REGIME_SLABS = [
  { slab: 'Up to ₹4,00,000', rate: 'Nil' },
  { slab: '₹4,00,001 to ₹8,00,000', rate: '5%' },
  { slab: '₹8,00,001 to ₹12,00,000', rate: '10%' },
  { slab: '₹12,00,001 to ₹16,00,000', rate: '15%' },
  { slab: '₹16,00,001 to ₹20,00,000', rate: '20%' },
  { slab: '₹20,00,001 to ₹24,00,000', rate: '25%' },
  { slab: 'Above ₹24,00,000', rate: '30%' },
];

const TDS_NEW_REGIME_FAQS = [
  {
    question: '1. Is TDS the same as my final tax?',
    answer:
      'No. TDS is tax deducted in advance. Your final liability is worked out when you file your Income Tax Return (ITR), and any excess deduction is refunded.',
  },
  {
    question: '2. Does the 87A rebate reduce my monthly TDS?',
    answer:
      'Yes. If your estimated income is within the ₹12 lakh limit, your employer should account for the rebate, so the monthly deduction can be zero.',
  },
  {
    question: '3. Why is my TDS higher than the calculator shows?',
    answer:
      "Common reasons include unreported other income such as interest, late investment declarations, or a mid-year job change where your previous employer's deductions are included. Check your payroll inputs first.",
  },
  {
    question: '4. Which law applies to salary paid before April 2026?',
    answer:
      'Salary paid up to 31 March 2026 is governed by Section 192 of the 1961 Act. Salary paid from 1 April 2026 falls under Section 392 of the 2025 Act.',
  },
  {
    question: '5. What is Form 130?',
    answer:
      'Form 130 is the TDS certificate for salary from FY 2026-27 onward, replacing Form 16 for this tax year. Your employer issues it after the year ends.',
  },
  {
    question: '6. Can I choose the old regime instead?',
    answer:
      'Yes. You can choose the regime that suits you, and your employer will deduct TDS on that basis. Compare both regimes with your deductions before deciding. The old regime has a ₹50,000 standard deduction and allows exemptions like 80C, but its rates are higher for most incomes.',
  },
  {
    question: "7. Is this calculator's result final?",
    answer:
      "No. It gives an estimate based on the slab rates and rules above. Your employer's payroll system and a qualified tax professional determine your exact deduction.",
  },
];

const TdsNewRegimeBlogArticle: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-8">
      <div className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>New Tax Regime Guide</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-violet-700 font-semibold">FY 2026-27 (AY 2027-28)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            TDS Calculator New Tax Regime India 2027
          </h2>
        </div>

        <div className="px-6 sm:px-8 py-6 space-y-6 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <figure className="overflow-hidden rounded-xl border border-violet-200/80 bg-violet-50/40">
            <img
              src="/assets/tds-new-regime-2027.webp"
              alt="TDS Calculator India – New Tax Regime FY 2026-27 (AY 2027-28) with ₹12,75,000 Tax-Free & ₹75,000 Standard Deduction"
              width={1200}
              height={670}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover block"
            />
          </figure>

          <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
            Wondering how much tax your employer will deduct from your salary this year? A TDS calculator for the new
            tax regime gives you a quick monthly estimate for FY 2026-27, which is assessed in AY 2027-28.
          </p>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">What Changed from April 2026</h3>
            <p>
              The Income-tax Act, 2025 came into force on 1 April 2026. Salary TDS now falls under{' '}
              <strong>Section 392</strong>, which replaces Section 192. Budget 2026 kept income tax slabs unchanged, so
              your rates are the same as last year.
            </p>
          </section>

          <section className="space-y-3.5">
            <h3 className="font-display text-xl font-bold text-slate-900">New Tax Regime Slabs for FY 2026-27</h3>
            <div className="border border-violet-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Taxable Income</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100">
                  {NEW_REGIME_SLABS.map((row) => (
                    <tr key={row.slab} className="hover:bg-violet-50/40">
                      <td className="py-2.5 px-4 text-slate-800 font-medium tabular-nums">{row.slab}</td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold text-violet-800 tabular-nums">
                        {row.rate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The new regime is the default. It offers a ₹75,000 standard deduction and a Section 87A rebate of up to
              ₹60,000, so income up to ₹12 lakh pays no tax. With the standard deduction, a gross salary of ₹12.75 lakh
              is effectively tax-free.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">How Monthly TDS Is Calculated</h3>
            <p>Your employer estimates your full-year tax and spreads it across the remaining months:</p>
            <ul className="bg-violet-50/75 border border-violet-200 rounded-xl p-4 sm:p-5 space-y-2 font-mono text-xs sm:text-sm text-slate-800">
              <li>Net taxable income = gross salary − ₹75,000 standard deduction − eligible exemptions</li>
              <li>Annual tax = slab tax, minus rebate if eligible</li>
              <li>Total payable = annual tax + 4% health and education cess</li>
              <li className="font-semibold text-violet-800 pt-0.5">
                Monthly TDS = total payable ÷ months remaining
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Worked Example</h3>
            <p>Suppose your gross annual salary is ₹14,50,000:</p>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px] bg-slate-50/80 border border-slate-200/80 rounded-xl py-4 pr-4">
              <li>
                <strong>Net taxable income:</strong> ₹14,50,000 − ₹75,000 ={' '}
                <span className="font-mono font-semibold text-slate-900 tabular-nums">₹13,75,000</span>
              </li>
              <li>
                <strong>Slab tax:</strong> ₹20,000 (5% band) + ₹40,000 (10% band) + ₹26,250 (15% on ₹1,75,000) ={' '}
                <span className="font-mono font-semibold text-slate-900 tabular-nums">₹86,250</span>
              </li>
              <li>
                <strong>Add 4% cess</strong> of <span className="font-mono tabular-nums">₹3,450</span>, for a total of{' '}
                <span className="font-mono font-semibold text-slate-900 tabular-nums">₹89,700</span> a year
              </li>
              <li>
                <strong>Monthly TDS:</strong> ₹89,700 ÷ 12 ={' '}
                <span className="font-mono font-semibold text-violet-800 tabular-nums">₹7,475</span>
              </li>
            </ol>
            <p>Use our TDS calculator to run this with your own salary and see the monthly figure instantly.</p>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Frequently Asked Questions</h3>
            <div className="border border-violet-200/80 rounded-xl divide-y divide-violet-100">
              {TDS_NEW_REGIME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-violet-50/50 transition-colors"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-violet-700' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
            <p>
              This content is general information, not tax advice. Rates and rules are based on Budget 2026 and the
              Income-tax Act, 2025, and should be checked against official sources before filing.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export const SubPages: React.FC<SubPagesProps> = ({
  path,
  activeTab,
  onTabChange,
  tdsSubTab,
  onTdsSubTabChange,
  onNavigate,
}) => {
  const matchedCluster = CLUSTER_ARTICLES.find((a) => a.slug === path);

  // Dedicated Calculator & Guide Cluster Pages (Title -> Tool -> Blog Content)
  if (matchedCluster) {
    return (
      <div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-violet-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Calculators</span>
          </a>
        </div>

        {matchedCluster.linkedTool && (
          <CalculatorWorkspace
            activeTab={activeTab}
            onTabChange={onTabChange}
            tdsSubTab={tdsSubTab}
            onTdsSubTabChange={onTdsSubTabChange}
            onNavigate={onNavigate}
            compactTitle={matchedCluster.title}
          />
        )}

        {matchedCluster.slug === '/tds-calculator' ? (
          <TdsNewRegimeBlogArticle />
        ) : matchedCluster.slug === '/pf-withdrawal-guide' ? (
          <EpfWithdrawalGuideArticle onNavigate={onNavigate} showBackButton={false} />
        ) : (
          <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-6">
            <div className="bg-white border border-violet-200/80 rounded-xl p-6 sm:p-8 space-y-5">
              <div className="text-xs text-slate-500">
                <span className="text-violet-700 font-medium">{matchedCluster.category}</span>
                <span aria-hidden="true"> · </span>
                <span>Target: {matchedCluster.targetKeyword}</span>
                <span aria-hidden="true"> · </span>
                <span>Last verified for FY 2026-27</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-slate-900">{matchedCluster.title}</h2>

              <div className="bg-violet-50/70 border border-violet-200 rounded-lg p-4 space-y-2">
                <p className="text-xs font-semibold text-violet-900">Key Rules Summary (FY 2026-27)</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                  {matchedCluster.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5 pt-2">
                {matchedCluster.sections.map((sec) => (
                  <section key={sec.heading} className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-slate-900">{sec.heading}</h3>
                    <p className="text-slate-700 leading-relaxed text-[15px]">{sec.body}</p>
                  </section>
                ))}
              </div>

              {matchedCluster.slug === '/tds-rates-2026-27' && (
                <div className="overflow-x-auto border border-violet-200 rounded-lg mt-4">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">Section</th>
                        <th className="py-2.5 px-3 font-semibold">Payment</th>
                        <th className="py-2.5 px-3 font-semibold">Threshold</th>
                        <th className="py-2.5 px-3 font-semibold">Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-violet-100">
                      {FY2627_TDS_TABLE.map((row) => (
                        <tr key={`${row.section}-${row.natureOfPayment}`}>
                          <td className="py-2.5 px-3 font-mono font-semibold text-violet-800">{row.section}</td>
                          <td className="py-2.5 px-3 text-slate-800">{row.natureOfPayment}</td>
                          <td className="py-2.5 px-3 text-slate-700 tabular-nums">{row.thresholdFY2627}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-900 tabular-nums">{row.rateWithPan}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </article>
        )}
      </div>
    );
  }

  // Dedicated PF Withdrawal & Tax Guide Blog Post (/guides)
  if (path === '/guides') {
    return <EpfWithdrawalGuideArticle onNavigate={onNavigate} />;
  }

  // AdSense-Ready SEO Trust & Legal Pages (/about-us, /contact-us, /disclaimer, /privacy-policy, /terms-and-conditions)
  return <LegalAndInfoPages path={path} onNavigate={onNavigate} />;
};
