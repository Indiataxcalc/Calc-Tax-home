import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Calendar, ChevronDown, Info } from 'lucide-react';
import { CLUSTER_ARTICLES, FY2627_TDS_TABLE } from '../data/seoContent';
import { CalculatorWorkspace } from './CalculatorWorkspace';
import { CalculatorTab, TdsSubTab } from './Header';
import { EpfWithdrawalGuideArticle } from './EpfWithdrawalGuideArticle';
import { LegalAndInfoPages } from './LegalAndInfoPages';
import { EvBookPage, EvBookThankYouPage } from './EvBookPage';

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
      'Yes. You can choose the regime that suits you, and your employer will deduct TDS on that basis. Compare both regimes with your deductions before deciding. The old regime has a ₹50,000 standard deduction and allows exemptions like 80C and HRA (check with our HRA Exemption Calculator), but its rates are higher for most incomes.',
  },
  {
    question: "7. Is this calculator's result final?",
    answer:
      "No. It gives an estimate based on the slab rates and rules above. Your employer's payroll system and a qualified tax professional determine your exact deduction.",
  },
];

interface BlogArticleNavProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const TdsNewRegimeBlogArticle: React.FC<BlogArticleNavProps> = ({ onNavigate }) => {
  const nav = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };
  const linkCls = 'text-violet-700 font-medium hover:underline underline-offset-2';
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
            <p>Use our <a href="/tds-on-salary-calculator" onClick={(e) => nav(e, '/tds-on-salary-calculator', 'tds', 'salary')} className={linkCls}>Salary TDS calculator</a> to run this with your own salary, or compare <a href="/tds-rates-2026-27" onClick={(e) => nav(e, '/tds-rates-2026-27')} className={linkCls}>all FY 2026-27 TDS rates</a>.</p>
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
          <div className="pt-2 border-t border-violet-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Related Calculators &amp; Tax Guides
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a href="/tds-calculator" onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Calculator New Tax Regime 2027</a>
              <a href="/tds-on-fd-calculator" onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS on FD Interest 2027</a>
              <a href="/tds-on-rent-calculator" onClick={(e) => nav(e, '/tds-on-rent-calculator', 'tds', 'rent')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS on Rent Calculator</a>
              <a href="/hra-exemption-calculator" onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">HRA Exemption Calculator</a>
              <a href="/epf-interest-calculator" onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">EPF Interest Calculator</a>
              <a href="/form-15g-pf-withdrawal" onClick={(e) => nav(e, '/form-15g-pf-withdrawal')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">Form 15G &amp; 15H Guide</a>
              <a href="/tds-rates-2026-27" onClick={(e) => nav(e, '/tds-rates-2026-27')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Rates Chart FY 2026-27</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};


const FD_LIMIT_ROWS = [
  { category: 'General individuals', limit: '₹50,000' },
  { category: 'Senior citizens (60 years and above)', limit: '₹1,00,000' },
];

const FD_TDS_FAQS = [
  {
    question: '1. What is TDS on FD interest?',
    answer:
      'It is tax the bank deducts from your FD interest before paying it to you. The amount is adjusted against your final tax when you file your return.',
  },
  {
    question: '2. What is the TDS on FD interest limit for FY 2026-27?',
    answer:
      'The limit is ₹50,000 per year for general individuals and ₹1,00,000 per year for senior citizens. Below this, the bank does not deduct TDS.',
  },
  {
    question: '3. How much TDS does the bank deduct on FD interest?',
    answer: 'It deducts 10% if you have a PAN linked, and 20% if you do not.',
  },
  {
    question: '4. How can I avoid TDS on FD interest?',
    answer:
      'Submit Form 15G (under 60) or Form 15H (60 and above) to your bank with your PAN. This works only if your total income is below the taxable limit.',
  },
  {
    question: '5. Does the bank deduct TDS on FD interest every year?',
    answer:
      'Only if your interest crosses the limit in that financial year. Renew your Form 15G or 15H every year to avoid deduction.',
  },
  {
    question: '6. Can I get back TDS deducted on my FD interest?',
    answer:
      'Yes. If your total tax is lower than the TDS deducted, file your ITR and claim a refund. Make sure the interest is shown in your return.',
  },
  {
    question: '7. Does TDS apply to interest from post office FDs too?',
    answer:
      'Yes, the same limits and rates apply to post office time deposits. Check the rules for your specific scheme.',
  },
];

const TdsOnFdBlogArticle: React.FC<BlogArticleNavProps> = ({ onNavigate }) => {
  const nav = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };
  const linkCls = 'text-violet-700 font-medium hover:underline underline-offset-2';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-8">
      <div className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>FD Interest TDS Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            TDS on FD Interest 2027: Limit, Rate &amp; How to Avoid It
          </h2>
        </div>

        <div className="px-6 sm:px-8 py-6 space-y-6 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
            Got an FD interest certificate and wondered why your bank cut some tax before paying you? That deduction is
            TDS on FD interest. Here&apos;s what it means for FY 2026-27 (AY 2027-28), in simple words.
          </p>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">What Is TDS on FD Interest?</h3>
            <p>
              TDS stands for Tax Deducted at Source. When your bank or post office pays interest on your fixed deposit
              above a set limit, it deducts tax upfront and deposits it with the government in your name. You get credit
              for it when you file your Income Tax Return (ITR).
            </p>
            <p>
              For FY 2026-27, the rule for FD interest sits under <strong>Section 393</strong> of the Income-tax Act,
              2025. It was earlier Section 194A of the 1961 Act.
            </p>
          </section>

          <section className="space-y-3.5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              TDS on FD Interest Limit for FY 2026-27
            </h3>
            <p>Banks deduct TDS only if the total interest paid to you in a financial year crosses these limits:</p>
            <div className="border border-violet-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Category</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Limit (per bank, per year)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100">
                  {FD_LIMIT_ROWS.map((row) => (
                    <tr key={row.category} className="hover:bg-violet-50/40">
                      <td className="py-2.5 px-4 text-slate-800 font-medium">{row.category}</td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold text-violet-800 tabular-nums">
                        {row.limit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Interest below the limit is not cut. Check the limit across all FDs held with the same bank or post
              office, because the bank adds up the interest from all of them.
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">TDS on FD Interest Rate</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>
                <strong>With PAN:</strong> 10% of the interest
              </li>
              <li>
                <strong>Without PAN:</strong> 20%
              </li>
            </ul>
            <p>
              So always link your PAN with your bank. Without it, the higher 20% rate applies, and your bank may ask
              for extra documents.
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">When Does the Bank Deduct TDS?</h3>
            <p>
              Banks usually calculate TDS on interest credited or paid during the year, often at the end of the
              financial year on 31 March. For cumulative FDs, where interest is added at maturity, the bank may deduct
              TDS on the accrued amount at year end.
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">How to Avoid TDS on FD Interest</h3>
            <p>If your total income is below the taxable limit, you can submit a declaration to stop the deduction:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>
                <strong>Form 15G:</strong> For individuals below 60 years
              </li>
              <li>
                <strong>Form 15H:</strong> For senior citizens aged 60 and above
              </li>
            </ul>
            <p>
              Submit it to your bank before the interest is credited, usually at the start of the financial year (see our <a href="/form-15g-pf-withdrawal" onClick={(e) => nav(e, '/form-15g-pf-withdrawal')} className={linkCls}>Form 15G &amp; 15H guide</a> for eligibility rules).
              Declarations must be renewed each year. Please confirm the current form details with your bank, since
              forms are being updated under the new Act.
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">Why You Still Pay Tax on FD Interest</h3>
            <p>
              TDS is only an advance. FD interest is added to your income and taxed at your slab rate. If your total tax
              is lower than the TDS deducted, you can claim a refund when you file your ITR. Check your interest in Form 26AS and AIS before filing, and review other deduction limits in our <a href="/tds-rates-2026-27" onClick={(e) => nav(e, '/tds-rates-2026-27')} className={linkCls}>FY 2026-27 TDS Rates Chart</a>.
            </p>
          </section>

          <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
            <p>
              This article is general information, not tax advice. Please confirm your situation with a qualified tax
              professional or your bank.
            </p>
          </div>

          <section className="space-y-3 pt-1">
            <h3 className="font-display text-xl font-bold text-slate-900">Frequently Asked Questions</h3>
            <div className="border border-violet-200/80 rounded-xl divide-y divide-violet-100">
              {FD_TDS_FAQS.map((faq, idx) => {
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
          <div className="pt-2 border-t border-violet-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Related Calculators &amp; Tax Guides
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a href="/tds-calculator" onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Calculator New Tax Regime 2027</a>
              <a href="/tds-on-fd-calculator" onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS on FD Interest 2027</a>
              <a href="/tds-on-rent-calculator" onClick={(e) => nav(e, '/tds-on-rent-calculator', 'tds', 'rent')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS on Rent Calculator</a>
              <a href="/hra-exemption-calculator" onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">HRA Exemption Calculator</a>
              <a href="/epf-interest-calculator" onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">EPF Interest Calculator</a>
              <a href="/form-15g-pf-withdrawal" onClick={(e) => nav(e, '/form-15g-pf-withdrawal')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">Form 15G &amp; 15H Guide</a>
              <a href="/tds-rates-2026-27" onClick={(e) => nav(e, '/tds-rates-2026-27')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Rates Chart FY 2026-27</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};


const RENT_TDS_FAQS = [
  {
    question: '1. How do I calculate rent TDS?',
    answer:
      'Multiply the rent paid in the year by the applicable rate, but only for payments above the monthly threshold. For individuals, the rate is 2% on rent above ₹50,000 per month.',
  },
  {
    question: '2. How do I use the rent tax calculator?',
    answer:
      'Enter your monthly rent, salary details, and property type. The tool shows TDS on rent, taxable rental income, and your HRA exemption. Then compare the results with your tax plan.',
  },
  {
    question: '3. Can I get HRA if I pay rent to my parents?',
    answer:
      "Yes, if the rent is genuine. Keep a written rent agreement, proof of payment such as bank transfers, and your parents' PAN if the rent exceeds ₹1 lakh per year.",
  },
  {
    question: '4. Is HRA available under the new tax regime?',
    answer:
      'No. The HRA exemption is not available under the new regime. You can still claim rent-related deductions only under the old regime.',
  },
  {
    question: '5. How do I pay TDS on rent?',
    answer:
      'Deduct the TDS when you pay rent, deposit it with the government using the prescribed challan, and file the quarterly TDS return. Give the landlord Form 16C or the new equivalent.',
  },
  {
    question: '6. What happens if I forget to deduct rent TDS?',
    answer:
      'You may have to pay the tax, interest, and penalties. The payment may also be disallowed as a deduction in your return.',
  },
  {
    question: '7. Is rental income taxed if the property is empty for a few months?',
    answer:
      'Tax applies on the expected annual rent for the year. If the property is vacant, the rent may be treated as nil, but you must keep records to support this.',
  },
];

const RentTaxBlogArticle: React.FC<BlogArticleNavProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const nav = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };
  const linkCls = 'text-violet-700 font-medium hover:underline underline-offset-2';

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-8">
      <div className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Rent Tax &amp; HRA Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Rent Tax Calculator India 2027: TDS, Rental Income &amp; HRA
          </h2>
        </div>

        <div className="px-6 sm:px-8 py-6 space-y-6 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <figure className="overflow-hidden rounded-xl border border-violet-200/80 bg-violet-50/40">
            <img
              src="/assets/rent-tax-calculator-2027.webp"
              alt="Rent Tax Calculator India 2027 – TDS on Rent, Rental Income & HRA for FY 2026-27"
              width={1200}
              height={670}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover block"
            />
          </figure>

          <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
            A Rent Tax Calculator India 2027 helps you work out three things: how much tax to deduct when you pay rent,
            how much tax you owe on rent you receive, and how much{' '}
            <a href="/hra-exemption-calculator" onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')} className={linkCls}>
              HRA
            </a>{' '}
            you can claim. This guide explains each one in simple words for FY 2026-27 (AY 2027-28).
          </p>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">TDS on Rent: Who Must Deduct It?</h3>
            <p>
              If you pay rent above ₹50,000 per month for a business property, the tenant must deduct TDS. Individuals
              and HUFs who are not required to get their accounts audited are covered by a separate rule. They must
              deduct 2% TDS on rent above ₹50,000 per month.
            </p>
            <p>The rates are:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>2% for plant, machinery, and equipment</li>
              <li>10% for land, building, and furniture (business use)</li>
              <li>2% for individuals and HUFs (non-audit) on residential rent above ₹50,000 per month</li>
            </ul>
            <p>
              Since 1 April 2026, these rules fall under the Income-tax Act, 2025. The old section numbers 194-I and
              194-IB are no longer the reference. Confirm the new section numbers before filing, or check our{' '}
              <a href="/tds-rates-2026-27" onClick={(e) => nav(e, '/tds-rates-2026-27')} className={linkCls}>
                FY 2026-27 TDS Rates Chart
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">Tax on Rental Income (For Landlords)</h3>
            <p>
              Rent you receive from a house is taxed under &ldquo;Income from House Property.&rdquo; The calculation
              works like this:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-[15px] bg-slate-50/80 border border-slate-200/80 rounded-xl py-4 pr-4">
              <li>Start with the annual rent you received.</li>
              <li>Subtract municipal taxes you actually paid during the year.</li>
              <li>Take 30% of the balance as a standard deduction.</li>
              <li>
                Add the result to your other income (such as{' '}
                <a href="/tds-calculator" onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')} className={linkCls}>
                  salary
                </a>{' '}
                or{' '}
                <a href="/tds-on-fd-calculator" onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')} className={linkCls}>
                  FD interest
                </a>
                ) and pay tax at your slab rate.
              </li>
            </ol>
            <p>Home loan interest can also be deducted, subject to limits, if the property is let out.</p>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-slate-900">HRA Exemption (For Tenants)</h3>
            <p>
              <a href="/hra-exemption-calculator" onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')} className={linkCls}>
                HRA
              </a>{' '}
              is available only under the old tax regime. The exemption is the lowest of these three amounts:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>Actual HRA received</li>
              <li>50% of salary (basic plus DA) for metro cities, or 40% for non-metro cities</li>
              <li>Actual rent paid minus 10% of salary</li>
            </ul>
            <p>
              Metro cities for this purpose are Delhi, Mumbai, Kolkata, and Chennai, along with other notified metros.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Worked Example</h3>
            <p>
              Suppose you pay ₹20,000 rent per month in Mumbai and your basic salary is ₹40,000 per month. Your HRA
              received is ₹18,000 per month.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] bg-violet-50/75 border border-violet-200 rounded-xl py-4 pr-4">
              <li>
                <strong>Actual HRA:</strong> <span className="font-mono font-semibold text-slate-900 tabular-nums">₹18,000</span>
              </li>
              <li>
                <strong>50% of salary:</strong> <span className="font-mono font-semibold text-slate-900 tabular-nums">₹20,000</span>
              </li>
              <li>
                <strong>Rent paid minus 10% of salary:</strong> ₹20,000 − ₹4,000 ={' '}
                <span className="font-mono font-semibold text-violet-800 tabular-nums">₹16,000</span>
              </li>
            </ul>
            <p>
              The lowest value is ₹16,000, so ₹16,000 per month is exempt. Verify your own figures with our{' '}
              <a href="/hra-exemption-calculator" onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')} className={linkCls}>
                HRA Exemption Calculator
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 pt-1">
            <h3 className="font-display text-xl font-bold text-slate-900">Frequently Asked Questions</h3>
            <div className="border border-violet-200/80 rounded-xl divide-y divide-violet-100">
              {RENT_TDS_FAQS.map((faq, idx) => {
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
              This content is general information, not tax advice. Rules and rates are based on the Income-tax Act,
              2025 and should be confirmed with official sources or a qualified tax professional before filing.
            </p>
          </div>

          <div className="pt-2 border-t border-violet-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Related Calculators &amp; Tax Guides
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a href="/tds-calculator" onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Calculator New Tax Regime 2027</a>
              <a href="/tds-on-fd-calculator" onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS on FD Interest 2027</a>
              <a href="/hra-exemption-calculator" onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">HRA Exemption Calculator</a>
              <a href="/epf-interest-calculator" onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">EPF Interest Calculator</a>
              <a href="/tds-rates-2026-27" onClick={(e) => nav(e, '/tds-rates-2026-27')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Rates Chart FY 2026-27</a>
              <a href="/pf-withdrawal-guide" onClick={(e) => nav(e, '/pf-withdrawal-guide')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">PF Withdrawal Guide</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};


const HRA_FAQS = [
  {
    question: '1. How do I use this HRA exemption calculator online?',
    answer:
      'Select Monthly or Annual, enter your Basic Salary, type your DA % and HRA % (the rupee amounts calculate automatically, or switch to ₹ Amount if you know exact numbers), enter your Actual Rent Paid, choose Metro or Non-Metro, and click Calculate.',
  },
  {
    question: '2. Is HRA exemption available under the New Tax Regime?',
    answer:
      'No. House Rent Allowance exemption is available only under the Old Tax Regime. Use this HRA exemption calculator old tax regime tool to see how much tax you save before choosing between the old and new regimes.',
  },
  {
    question: '3. Which cities count as Metro for 50% HRA?',
    answer:
      'Delhi, Mumbai, Kolkata, and Chennai qualify for the 50% Basic + DA cap. All other cities—including Bengaluru, Hyderabad, Pune, and Gurugram—use the 40% non-metro cap under current income tax rules.',
  },
  {
    question: '4. When do I need my landlord’s PAN for HRA?',
    answer:
      'If your annual rent exceeds ₹1,00,000 (₹8,333 per month), you must provide your landlord’s PAN to your employer along with rent receipts or a rent agreement.',
  },
  {
    question: '5. Can I claim HRA if I pay rent to my parents?',
    answer:
      'Yes, provided it is a genuine tenancy with a written rent agreement, monthly bank transfers, and your parents report the rental income in their own Income Tax Return.',
  },
];

const HraGuideBlogArticle: React.FC<BlogArticleNavProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const nav = (e: React.MouseEvent, path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };
  const linkCls = 'text-violet-700 font-medium hover:underline underline-offset-2';

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-8">
      <div className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Easy HRA Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            How to Use the HRA Exemption Calculator Online (Old Tax Regime)
          </h2>
        </div>

        <div className="px-6 sm:px-8 py-6 space-y-6 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
            Our <strong>HRA exemption calculator</strong> makes it effortless to find how much of your House Rent
            Allowance is tax-free. Whether you are checking your payslip or planning your{' '}
            <a href="/tds-on-salary-calculator" onClick={(e) => nav(e, '/tds-on-salary-calculator', 'tds', 'salary')} className={linkCls}>
              monthly salary TDS
            </a>
            , this <strong>income tax HRA exemption calculator</strong> automatically converts your DA % and HRA % into
            rupee amounts so you don&apos;t have to do manual math.
          </p>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Step-by-Step: How to Use This HRA Exemption Calculator Online
            </h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px] bg-violet-50/60 border border-violet-200 rounded-xl py-4 pr-4">
              <li>
                <strong>Choose Monthly or Annual:</strong> Pick <em>Monthly</em> if you are reading your monthly
                payslip, or <em>Annual</em> if you are reading your yearly CTC breakup.
              </li>
              <li>
                <strong>Enter Your Basic Salary:</strong> Type your Basic Pay from your salary slip.
              </li>
              <li>
                <strong>Enter DA % (or ₹ Amount):</strong> Just enter your Dearness Allowance percentage (e.g.,{' '}
                <code>0%</code> or <code>50%</code> of Basic). The calculator automatically computes the DA rupee
                amount. You can also switch to <em>₹ Amount</em> anytime.
              </li>
              <li>
                <strong>Enter HRA % (or ₹ Amount):</strong> Type the HRA percentage mentioned in your offer letter
                (usually <code>40%</code> or <code>50%</code> of Basic). The exact HRA amount appears automatically.
              </li>
              <li>
                <strong>Enter Rent Paid &amp; City Type:</strong> Type your actual rent paid and select{' '}
                <strong>Metro</strong> (Delhi, Mumbai, Kolkata, Chennai) or <strong>Non-Metro</strong>, then press{' '}
                <strong>Calculate</strong>.
              </li>
            </ol>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">
              HRA Exemption Calculator Income Tax Formula (Old Tax Regime)
            </h3>
            <p>
              If you use an <strong>HRA exemption calculator old tax regime</strong> tool, your tax-free HRA is the{' '}
              <strong>lowest</strong> of these three amounts:
            </p>
            <ul className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 sm:p-5 space-y-2 text-sm sm:text-[15px]">
              <li>
                <strong>1. Actual HRA received</strong> from your employer
              </li>
              <li>
                <strong>2. Salary Cap:</strong> 50% of (Basic + DA) for Metro cities, or 40% for Non-Metro cities
              </li>
              <li>
                <strong>3. Excess Rent Paid:</strong> Actual rent paid minus 10% of (Basic + DA)
              </li>
            </ul>
            <p>
              Remember that this <strong>HRA exemption calculator income tax</strong> benefit applies only when you opt
              for the Old Tax Regime. Under the{' '}
              <a href="/tds-calculator" onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')} className={linkCls}>
                New Tax Regime
              </a>
              , HRA exemption is not available, though you get lower slab rates and a ₹75,000 standard deduction.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-xl font-bold text-slate-900">Quick Example</h3>
            <p>
              Suppose your monthly Basic Salary is ₹55,000, DA is 0%, HRA is 40% (₹22,000), and you pay ₹20,000 rent in
              Mumbai (Metro):
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>Actual HRA received: ₹22,000/month</li>
              <li>50% of Basic + DA: ₹27,500/month</li>
              <li>Rent paid − 10% of Basic: ₹20,000 − ₹5,500 = <strong>₹14,500/month</strong></li>
            </ul>
            <p>
              The lowest of the three is <strong>₹14,500/month</strong> (₹1,74,000/year), which is completely exempt
              from income tax. If your monthly rent exceeds ₹50,000, also check our{' '}
              <a href="/tds-on-rent-calculator" onClick={(e) => nav(e, '/tds-on-rent-calculator', 'tds', 'rent')} className={linkCls}>
                Rent Tax Calculator India 2027
              </a>{' '}
              to verify 2% rent TDS compliance.
            </p>
          </section>

          <section className="space-y-3 pt-1">
            <h3 className="font-display text-xl font-bold text-slate-900">Frequently Asked Questions</h3>
            <div className="border border-violet-200/80 rounded-xl divide-y divide-violet-100">
              {HRA_FAQS.map((faq, idx) => {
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

          <div className="pt-2 border-t border-violet-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Related Calculators &amp; Tax Guides
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a href="/tds-calculator" onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Calculator New Tax Regime 2027</a>
              <a href="/tds-on-rent-calculator" onClick={(e) => nav(e, '/tds-on-rent-calculator', 'tds', 'rent')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">Rent Tax Calculator India 2027</a>
              <a href="/tds-on-fd-calculator" onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS on FD Interest 2027</a>
              <a href="/epf-interest-calculator" onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">EPF Interest Calculator</a>
              <a href="/tds-rates-2026-27" onClick={(e) => nav(e, '/tds-rates-2026-27')} className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 font-medium hover:bg-violet-100 transition-colors">TDS Rates Chart FY 2026-27</a>
            </div>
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
          <TdsNewRegimeBlogArticle onNavigate={onNavigate} />
        ) : matchedCluster.slug === '/tds-on-rent-calculator' ? (
          <RentTaxBlogArticle onNavigate={onNavigate} />
        ) : matchedCluster.slug === '/tds-on-fd-calculator' ? (
          <TdsOnFdBlogArticle onNavigate={onNavigate} />
        ) : matchedCluster.slug === '/hra-exemption-calculator' ? (
          <HraGuideBlogArticle onNavigate={onNavigate} />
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

  // EV Charging Station Business eBook (/ev-book and /ev-book/thank-you)
  if (path === '/e-book' || path === '/ev-book') {
    return <EvBookPage />;
  }
  if (path === '/ev-book/thank-you') {
    return <EvBookThankYouPage onNavigate={onNavigate} />;
  }

  // Dedicated PF Withdrawal & Tax Guide Blog Post (/guides)
  if (path === '/guides') {
    return <EpfWithdrawalGuideArticle onNavigate={onNavigate} />;
  }

  // AdSense-Ready SEO Trust & Legal Pages (/about-us, /contact-us, /disclaimer, /privacy-policy, /terms-and-conditions)
  return <LegalAndInfoPages path={path} onNavigate={onNavigate} />;
};
