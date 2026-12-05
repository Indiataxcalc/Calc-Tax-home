import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FY2627_TDS_TABLE, HINGLISH_FAQS } from '../data/seoContent';

const NEW_REGIME_SLABS = [
  { slab: 'Up to ₹4,00,000', rate: 'Nil' },
  { slab: '₹4,00,001 to ₹8,00,000', rate: '5%' },
  { slab: '₹8,00,001 to ₹12,00,000', rate: '10%' },
  { slab: '₹12,00,001 to ₹16,00,000', rate: '15%' },
  { slab: '₹16,00,001 to ₹20,00,000', rate: '20%' },
  { slab: '₹20,00,001 to ₹24,00,000', rate: '25%' },
  { slab: 'Above ₹24,00,000', rate: '30%' },
];

export const PillarSeoSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      {/* Main Home Page Guide Content */}
      <section className="bg-white border border-violet-200/80 rounded-xl p-6 sm:p-8 lg:p-10 shadow-[0_2px_10px_rgba(109,40,217,0.04)]">
        <div className="max-w-3xl space-y-5 text-slate-700 leading-relaxed text-[15px] sm:text-base">
          <div className="text-xs font-medium text-slate-500">
            <span className="text-violet-700 font-semibold">Last updated: December 2026</span>
            <span aria-hidden="true"> · </span>
            <span>FY 2026-27 (AY 2027-28)</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Salary TDS Calculator India 2027: Monthly TDS for FY 2026-27
          </h2>

          <p>
            Your payslip shows a tax deduction every month, but it isn&apos;t always clear how your employer arrived at
            that number. A <strong>Salary TDS calculator India 2027</strong> gives you a quick estimate. Here&apos;s
            how the numbers work for FY 2026-27, the year you&apos;ll file in 2027.
          </p>

          <h3 className="font-display text-xl font-bold text-slate-900 pt-2">
            What changed from April 2026
          </h3>

          <p>
            The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. Salary TDS now falls under{' '}
            <strong>Section 392</strong>, which replaces Section 192. The good news is that Budget 2026 kept income
            tax slabs unchanged, so your rates are the same as last year.
          </p>

          <h3 className="font-display text-xl font-bold text-slate-900 pt-2">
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
            The new regime is the default. It gives a ₹75,000 standard deduction and a Section 87A rebate of up to
            ₹60,000, so income up to ₹12 lakh is effectively tax-free. The old regime allows a ₹50,000 standard
            deduction and exemptions such as 80C, but its rates are higher for most incomes. Compare both before you
            choose.
          </p>

          <h3 className="font-display text-xl font-bold text-slate-900 pt-2">
            How monthly TDS is calculated
          </h3>

          <p>Your employer estimates your full-year tax and spreads it across the remaining months:</p>

          <div className="bg-violet-50/75 border border-violet-200 rounded-lg p-4 sm:p-5 font-mono text-xs sm:text-sm text-slate-800 space-y-2">
            <p className="text-slate-700">
              Net taxable income = gross salary − standard deduction − eligible exemptions
            </p>
            <p className="text-slate-700">Annual tax = slab tax, minus rebate if eligible</p>
            <p className="text-slate-700">Total payable = annual tax + 4% health and education cess</p>
            <p className="font-semibold text-violet-800 pt-0.5">
              Monthly TDS = total payable ÷ months remaining
            </p>
          </div>

          <h3 className="font-display text-xl font-bold text-slate-900 pt-2">
            Worked example (new regime)
          </h3>

          <p>Say your gross annual salary is ₹14,50,000.</p>

          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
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
          </ul>

          <h3 className="font-display text-xl font-bold text-slate-900 pt-2">
            Why your deduction might differ
          </h3>

          <p>
            An estimate is only as good as the information behind it. Your employer bases TDS on the declarations you
            submit, so a few things can change the figure:
          </p>

          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
            <li>Other income, such as interest or rent, that you haven&apos;t reported</li>
            <li>Investment declarations submitted late</li>
            <li>A job change mid-year, since your previous employer&apos;s deductions are included in the calculation</li>
          </ul>

          <h3 className="font-display text-xl font-bold text-slate-900 pt-2">Other rules to know</h3>

          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
            <li>
              <strong>Annual certificate:</strong> From this tax year, your TDS certificate is Form 130. Check it
              against your payslips when you file.
            </li>
            <li>
              <strong>PF withdrawals:</strong> A premature EPF withdrawal of ₹50,000 or more before five years of
              service attracts 10% TDS under Section 392, unless you submit the required declaration.
            </li>
            <li>
              <strong>PAN:</strong> Without a valid PAN, higher deduction rates apply, so keep it linked to your
              employer&apos;s records.
            </li>
          </ul>
        </div>
      </section>

      {/* Quick Reference Tax & TDS Rate Table for FY 2026-27 */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Quick Reference TDS Rate &amp; Threshold Table (FY 2026-27)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Verified statutory exemption thresholds and deduction rates applicable across India for FY 2026-27.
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

      {/* Conversational Hinglish FAQ Section */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Frequently Asked Questions (Conversational Hinglish Guide)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Common questions Indian taxpayers ask about TDS, Form 15G/15H, HRA, and PF withdrawal.
          </p>
        </div>

        <div className="bg-white border border-violet-200/80 rounded-xl divide-y divide-violet-100">
          {HINGLISH_FAQS.map((faq, idx) => {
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
