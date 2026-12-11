import React, { useState } from 'react';
import { ChevronDown, BookOpen, Calendar, Info } from 'lucide-react';
import { FY2627_TDS_TABLE, ENGLISH_FAQS } from '../data/seoContent';
import { CalculatorTab, TdsSubTab } from './Header';

interface PillarSeoSectionProps {
  onNavigate?: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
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

export const PillarSeoSection: React.FC<PillarSeoSectionProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const nav = (
    e: React.MouseEvent,
    path: string,
    tool?: CalculatorTab,
    sub?: TdsSubTab
  ) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, sub);
  };

  const linkCls = 'text-violet-700 font-medium hover:underline underline-offset-2';

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      {/* Editorial Blog-Style Guide Article */}
      <section className="bg-white border border-violet-200/80 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(109,40,217,0.05)]">
        {/* Blog Header Banner */}
        <div className="px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-5 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-violet-50/40">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Tax Guide</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-violet-700 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Last updated: December 2026</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Salary TDS Calculator India 2027: Monthly TDS for FY 2026-27
          </h2>
        </div>

        {/* Blog Body */}
        <div className="px-6 sm:px-8 lg:px-10 py-6 sm:py-8">
          <div className="max-w-3xl space-y-6 text-slate-700 leading-relaxed text-[15px] sm:text-base">
            <p className="text-slate-800 text-base sm:text-[17px] leading-relaxed">
              Your payslip shows a tax deduction every month, but it isn&apos;t always clear how your employer arrived
              at that number. A{' '}
              <a
                href="/tds-on-salary-calculator"
                onClick={(e) => nav(e, '/tds-on-salary-calculator', 'tds', 'salary')}
                className={linkCls}
              >
                Salary TDS calculator India 2027
              </a>{' '}
              gives you a quick estimate. Here&apos;s how the numbers work for FY 2026-27, the year you&apos;ll file in
              2027.
            </p>

            <section className="space-y-2.5 pt-1">
              <h3 className="font-display text-xl font-bold text-slate-900">
                What changed from April 2026
              </h3>
              <p>
                The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. Salary TDS now falls under{' '}
                <strong>Section 392</strong>, which replaces Section 192. The good news is that Budget 2026 kept
                income tax slabs unchanged, so your rates are the same as last year. You can also review all updated
                sections in our{' '}
                <a
                  href="/tds-rates-2026-27"
                  onClick={(e) => nav(e, '/tds-rates-2026-27')}
                  className={linkCls}
                >
                  TDS Rates Chart for FY 2026-27
                </a>
                .
              </p>
            </section>

            <section className="space-y-3.5 pt-1">
              <h3 className="font-display text-xl font-bold text-slate-900">
                New regime slabs for FY 2026-27
              </h3>

              <div className="border border-violet-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Taxable income</th>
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
                The{' '}
                <a
                  href="/tds-calculator"
                  onClick={(e) => nav(e, '/tds-calculator', 'tds', 'salary')}
                  className={linkCls}
                >
                  new regime
                </a>{' '}
                is the default. It gives a ₹75,000 standard deduction and a Section 87A rebate of up to ₹60,000, so
                income up to ₹12 lakh is effectively tax-free. The old regime allows a ₹50,000 standard deduction and
                exemptions such as 80C and{' '}
                <a
                  href="/hra-exemption-calculator"
                  onClick={(e) => nav(e, '/hra-exemption-calculator', 'hra')}
                  className={linkCls}
                >
                  HRA exemption
                </a>
                , but its rates are higher for most incomes. Compare both before you choose.
              </p>
            </section>

            <section className="space-y-3 pt-1">
              <h3 className="font-display text-xl font-bold text-slate-900">
                How monthly TDS is calculated
              </h3>
              <p>Your employer estimates your full-year tax and spreads it across the remaining months:</p>

              <ul className="bg-violet-50/75 border border-violet-200 rounded-xl p-4 sm:p-5 space-y-2 font-mono text-xs sm:text-sm text-slate-800">
                <li>Net taxable income = gross salary − standard deduction − eligible exemptions</li>
                <li>Annual tax = slab tax, minus rebate if eligible</li>
                <li>Total payable = annual tax + 4% health and education cess</li>
                <li className="font-semibold text-violet-800 pt-0.5">
                  Monthly TDS = total payable ÷ months remaining
                </li>
              </ul>
            </section>

            <section className="space-y-3 pt-1">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Worked example (new regime)
              </h3>
              <p>Say your gross annual salary is ₹14,50,000.</p>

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
                  <strong>Add 4% cess</strong> of <span className="font-mono tabular-nums">₹3,450</span>, for a total
                  of <span className="font-mono font-semibold text-slate-900 tabular-nums">₹89,700</span> a year
                </li>
                <li>
                  <strong>Monthly TDS:</strong> ₹89,700 ÷ 12 ={' '}
                  <span className="font-mono font-semibold text-violet-800 tabular-nums">₹7,475</span>
                </li>
              </ol>
            </section>

            <section className="space-y-2.5 pt-1">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Why your deduction might differ
              </h3>
              <p>
                An estimate is only as good as the information behind it. Your employer bases TDS on the declarations
                you submit, so a few things can change the figure:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
                <li>
                  Other income, such as{' '}
                  <a
                    href="/tds-on-fd-calculator"
                    onClick={(e) => nav(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                    className={linkCls}
                  >
                    FD interest
                  </a>{' '}
                  or{' '}
                  <a
                    href="/tds-on-rent-calculator"
                    onClick={(e) => nav(e, '/tds-on-rent-calculator', 'tds', 'rent')}
                    className={linkCls}
                  >
                    rent
                  </a>
                  , that you haven&apos;t reported
                </li>
                <li>Investment declarations submitted late</li>
                <li>
                  A job change mid-year, since your previous employer&apos;s deductions are included in the calculation
                </li>
              </ul>
            </section>

            <section className="space-y-2.5 pt-1">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Other rules to know
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
                <li>
                  <strong>Annual certificate:</strong> From this tax year, your TDS certificate is Form 130. Check it
                  against your payslips when you file.
                </li>
                <li>
                  <strong>PF withdrawals:</strong> A{' '}
                  <a
                    href="/pf-withdrawal-guide"
                    onClick={(e) => nav(e, '/pf-withdrawal-guide')}
                    className={linkCls}
                  >
                    premature EPF withdrawal
                  </a>{' '}
                  of ₹50,000 or more before five years of service attracts 10% TDS under Section 392, unless you submit
                  the{' '}
                  <a
                    href="/form-15g-pf-withdrawal"
                    onClick={(e) => nav(e, '/form-15g-pf-withdrawal')}
                    className={linkCls}
                  >
                    Form 15G / 15H declaration
                  </a>
                  . You can also project your balance with our{' '}
                  <a
                    href="/epf-interest-calculator"
                    onClick={(e) => nav(e, '/epf-interest-calculator', 'epf')}
                    className={linkCls}
                  >
                    EPF Interest Calculator
                  </a>
                  .
                </li>
                <li>
                  <strong>PAN:</strong> Without a valid PAN, higher deduction rates apply, so keep it linked to your
                  employer&apos;s records.
                </li>
              </ul>
            </section>

            {/* Editorial Note */}
            <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <Info className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
              <p>
                This is general information, not tax advice. Your employer&apos;s payroll system and a qualified tax
                professional make the final call on your exact deduction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Reference Tax & TDS Rate Table for FY 2026-27 */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Quick Reference TDS Rate &amp; Threshold Table (FY 2026-27)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Verified statutory exemption thresholds and deduction rates applicable across India for FY 2026-27.{' '}
            <a
              href="/tds-rates-2026-27"
              onClick={(e) => nav(e, '/tds-rates-2026-27')}
              className={linkCls}
            >
              View full TDS rates guide →
            </a>
          </p>
        </div>

        <div className="bg-white border border-violet-200/80 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-violet-50 border-b border-violet-200 text-violet-950">
                <tr>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">Section</th>
                  <th className="py-3 px-4 font-semibold">Nature of Payment</th>
                  <th className="py-3 px-4 font-semibold">FY 2026-27 Threshold</th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">With PAN</th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">Without PAN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-100">
                {FY2627_TDS_TABLE.map((row) => (
                  <tr key={`${row.section}-${row.natureOfPayment}`} className="hover:bg-violet-50/40">
                    <td className="py-3 px-4 font-mono font-semibold text-violet-800 whitespace-nowrap">
                      {row.section}
                    </td>
                    <td className="py-3 px-4 text-slate-800 font-medium">{row.natureOfPayment}</td>
                    <td className="py-3 px-4 text-slate-700 tabular-nums">{row.thresholdFY2627}</td>
                    <td className="py-3 px-4 font-mono text-slate-900 tabular-nums">{row.rateWithPan}</td>
                    <td className="py-3 px-4 font-mono text-slate-600 tabular-nums">{row.rateNoPan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* English FAQ Section */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Common questions Indian taxpayers ask about salary TDS, Form 130, Form 15G/15H, HRA, and EPF withdrawal.
          </p>
        </div>

        <div className="bg-white border border-violet-200/80 rounded-xl divide-y divide-violet-100">
          {ENGLISH_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-violet-50/50 transition-colors"
                >
                  <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-violet-700' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
};
