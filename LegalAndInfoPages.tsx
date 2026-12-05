import React, { useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Mail,
  MapPin,
  ShieldCheck,
  FileText,
  Send,
  AlertCircle,
  Lock,
  Scale,
} from 'lucide-react';
import { CalculatorTab, TdsSubTab } from './Header';

interface LegalAndInfoPagesProps {
  path: string;
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

const LAST_UPDATED_LABEL = 'November 26, 2026';

export const LegalAndInfoPages: React.FC<LegalAndInfoPagesProps> = ({ path, onNavigate }) => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Calculator Query / Feedback');
  const [contactMessage, setContactMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[calctax.in] ${contactTopic} – ${contactName || 'Visitor Inquiry'}`;
    const body = [
      `Name: ${contactName}`,
      `Email: ${contactEmail}`,
      `Topic: ${contactTopic}`,
      '',
      contactMessage,
    ].join('\n');

    setSubmittedNotice(true);
    window.location.href = `mailto:sumitroy2110@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const renderBackNav = () => (
    <div className="mb-4">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-violet-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Tax Calculator Home</span>
      </button>
    </div>
  );

  // 1. ABOUT US (/about-us)
  if (path === '/about-us') {
    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {renderBackNav()}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-9 space-y-7">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span className="text-violet-700 font-semibold">About calctax.in</span>
              <span aria-hidden="true">·</span>
              <span>Indian Personal Finance &amp; Tax Tools</span>
              <span aria-hidden="true">·</span>
              <span>Updated {LAST_UPDATED_LABEL}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              About Tax Calculator (calctax.in)
            </h1>
            <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed">
              <strong>Tax Calculator (calctax.in)</strong> is an independent Indian personal finance and tax
              utility platform built to make Tax Deducted at Source (TDS), House Rent Allowance (HRA), and
              Employees&apos; Provident Fund (EPF) calculations fast, transparent, and easy to verify for everyday
              taxpayers.
            </p>
          </header>

          {/* Publisher Card */}
          <section className="bg-violet-50/70 border border-violet-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src="/assets/aistudio/IMG_20241112_153310217_HDR_AE_86169a88.jpg"
              alt="Sumit Roy – Founder and Publisher at calctax.in"
              referrerPolicy="no-referrer"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover object-center border border-slate-200 shrink-0"
            />
            <div className="space-y-1.5 text-sm text-slate-700">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-800">
                Founder &amp; Independent Publisher
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">Sumit Roy</h2>
              <p className="leading-relaxed">
                Sumit Roy researches Indian Income Tax Act provisions, Finance Act amendments, and EPFO
                circulars to publish practical calculators and step-by-step compliance guides in plain English.
              </p>
              <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-violet-700 shrink-0" />
                  <span>Bamangachi, Murali, North 24 Parganas, West Bengal, India</span>
                </span>
                <a
                  href="mailto:sumitroy2110@gmail.com"
                  className="inline-flex items-center gap-1.5 text-violet-700 hover:underline"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>sumitroy2110@gmail.com</span>
                </a>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">Our Mission &amp; What We Offer</h2>
            <p className="text-slate-700 leading-relaxed text-[15px]">
              Indian tax rules change frequently across Union Budgets, CBDT notifications, and EPFO updates. Many
              salaried employees, pensioners, landlords, and freelancers struggle to understand how much tax will be
              deducted before their salary, fixed deposit interest, or rent payout arrives. Our mission is to remove
              that guesswork through accurate, no-signup tools verified for <strong>FY 2026-27 (AY 2027-28)</strong>:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                {
                  title: 'TDS Calculator (Sec 192, 194A, 194I / 194IB)',
                  desc: 'Compare New vs Old Tax Regime salary TDS with ₹75,000 standard deduction & Section 87A rebate, bank FD thresholds, and rent TDS.',
                },
                {
                  title: 'HRA Exemption Calculator (Sec 10(13A))',
                  desc: 'Evaluate all three statutory clauses for Metro (50%) and Non-Metro (40%) residences with instant exempt vs taxable split.',
                },
                {
                  title: 'EPF Interest & Corpus Calculator (8.25%)',
                  desc: 'Compute monthly running-balance EPF interest at the verified 8.25% p.a. rate along with long-term retirement projections.',
                },
                {
                  title: 'Plain-Language Compliance Guides',
                  desc: 'Actionable walkthroughs for online EPF withdrawals, Form 15G/15H submissions, Form 26QC rent filings, and TDS rate charts.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
                  <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-violet-700 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Editorial Accuracy, Privacy &amp; How We Stay Free
            </h2>
            <p className="text-slate-700 leading-relaxed text-[15px]">
              <strong>Formula Verification:</strong> Every calculator on calctax.in is reviewed against official
              Income Tax Department slabs, Finance Act provisions, and EPFO circulars. Whenever statutory thresholds
              change—such as the Section 194IB 2% rent TDS rate, revised Section 194A FD limits, or updated Section
              192A EPF TDS provisions—our calculation engines and guides are updated promptly.
            </p>
            <p className="text-slate-700 leading-relaxed text-[15px]">
              <strong>Privacy-First Computation:</strong> All salary, rent, FD interest, and provident fund figures
              entered into our calculators are processed directly inside your browser. We do not require registration,
              PAN/Aadhaar uploads, or account logins, and we never store your financial inputs on external servers.
            </p>
            <p className="text-slate-700 leading-relaxed text-[15px]">
              <strong>Advertising &amp; Monetization Transparency:</strong> To keep every calculator, PDF export, and
              tax guide 100% free for users across India, calctax.in is supported by display advertising (including
              Google AdSense) and clearly disclosed partner or affiliate links. Advertising partners never influence
              our tax formulas or editorial recommendations.
            </p>
          </section>

          <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors"
            >
              <Calculator className="w-4 h-4" />
              <span>Try TDS Calculator</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact-us')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-violet-800 bg-violet-50 border border-violet-200 hover:bg-violet-100 rounded-lg transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Our Team</span>
            </button>
          </div>
        </div>
      </article>
    );
  }

  // 2. CONTACT US (/contact-us)
  if (path === '/contact-us') {
    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {renderBackNav()}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-9 space-y-7">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span className="text-violet-700 font-semibold">Support &amp; Inquiries</span>
              <span aria-hidden="true">·</span>
              <span>calctax.in</span>
              <span aria-hidden="true">·</span>
              <span>Response within 24–48 business hours</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Contact Tax Calculator (calctax.in)
            </h1>
            <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed">
              Have a question about a TDS, HRA, or EPF calculation, spotted a statutory update we should review, or
              want to reach out regarding advertising, partnerships, or privacy compliance? We welcome feedback from
              taxpayers, finance professionals, and partners.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Direct Contact Details */}
            <div className="md:col-span-5 space-y-4">
              <div className="bg-violet-50/75 border border-violet-200 rounded-xl p-5 space-y-4">
                <h2 className="font-display text-base font-bold text-slate-900">Official Contact Details</h2>

                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-violet-700 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-slate-900">Email Support</p>
                      <a
                        href="mailto:sumitroy2110@gmail.com"
                        className="text-violet-700 hover:underline break-all"
                      >
                        sumitroy2110@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-violet-700 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-slate-900">Publisher Location</p>
                      <p className="text-slate-600">
                        Sumit Roy
                        <br />
                        Bamangachi, Murali, North 24 Parganas
                        <br />
                        West Bengal, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5 text-xs sm:text-sm text-slate-600">
                <p className="font-display font-bold text-slate-900">How We Can Help</p>
                <ul className="list-disc pl-4 space-y-1.5">
                  <li>Reporting calculation discrepancies or suggesting new tax tools</li>
                  <li>Corrections or updates to EPF withdrawal &amp; TDS compliance guides</li>
                  <li>Advertising, sponsorship, and monetization inquiries</li>
                  <li>Privacy Policy, GDPR/DPDP data, or copyright requests</li>
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Security Notice:</strong> Please never share sensitive personal documents such as your
                  Aadhaar number, PAN card, bank account credentials, or OTPs via email or this contact form.
                </p>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <form
              onSubmit={handleContactSubmit}
              className="md:col-span-7 bg-slate-50/70 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-slate-900">Send Us a Message</h2>

              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800 mb-1">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800 mb-1">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-semibold text-slate-800 mb-1">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={contactTopic}
                  onChange={(e) => setContactTopic(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600"
                >
                  <option value="Calculator Query / Feedback">Calculator Query / Feedback</option>
                  <option value="EPF & Tax Guide Suggestion">EPF &amp; Tax Guide Suggestion</option>
                  <option value="Advertising & Monetization Inquiry">Advertising &amp; Monetization Inquiry</option>
                  <option value="Privacy / Legal / Removal Request">Privacy / Legal / Removal Request</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800 mb-1">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Describe your question, feedback, or partnership inquiry..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send Message via Email</span>
              </button>

              {submittedNotice && (
                <p className="text-xs sm:text-sm text-violet-800 bg-violet-50 border border-violet-200 rounded-lg p-3">
                  Your default email app has been opened to send your inquiry to{' '}
                  <strong>sumitroy2110@gmail.com</strong>. If it did not open automatically, please email us
                  directly at{' '}
                  <a href="mailto:sumitroy2110@gmail.com" className="underline font-semibold">
                    sumitroy2110@gmail.com
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </article>
    );
  }

  // 3. DISCLAIMER (/disclaimer)
  if (path === '/disclaimer') {
    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {renderBackNav()}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-9 space-y-6">
          <header className="space-y-2.5 border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span className="text-violet-700 font-semibold">Legal &amp; Financial Notice</span>
              <span aria-hidden="true">·</span>
              <span>Last Updated: {LAST_UPDATED_LABEL}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Disclaimer – calctax.in
            </h1>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              Please read this Disclaimer carefully before using any tax calculator, financial estimator, or
              informational guide published on <strong>Tax Calculator (https://calctax.in)</strong>.
            </p>
          </header>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-violet-700 shrink-0" />
              <span>1. Informational &amp; Educational Purpose Only</span>
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              All calculators, rate tables, and articles on <strong>calctax.in</strong>—including the TDS Calculator
              (Sections 192, 194A, 194I, and 194IB), HRA Exemption Calculator (Section 10(13A)), EPF Interest
              Calculator, and EPF Withdrawal Guide—are provided strictly for general informational and educational
              purposes. While every reasonable effort is made to keep formulas aligned with the Indian Income Tax Act,
              1961, Finance Act updates for FY 2026-27 (AY 2027-28), and EPFO circulars, exact statutory liability
              may vary based on individual circumstances, employer payroll policies, and official notifications.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              2. No Professional, Chartered Accountant, or Legal Advice
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              Nothing on this website constitutes formal tax advice, legal opinion, accounting certification, or
              investment recommendation. Using calctax.in does not create a Chartered Accountant–client or
              advisor–client relationship with the publisher (Sumit Roy). Before filing Income Tax Returns (ITR),
              submitting Form 15G/15H, or executing financial transactions, please consult a qualified Chartered
              Accountant (CA) or verify rules directly on official portals such as{' '}
              <span className="font-medium text-slate-900">incometax.gov.in</span> and{' '}
              <span className="font-medium text-slate-900">epfindia.gov.in</span>.
            </p>
          </section>

          <section className="space-y-2.5 bg-violet-50/70 border border-violet-200 rounded-xl p-5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              3. Advertising, Google AdSense &amp; Monetization Disclosure
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              To maintain free access to all tax tools without paywalls, <strong>calctax.in</strong> participates in
              online advertising and monetization programs, including <strong>Google AdSense</strong>, programmatic
              ad networks, and select affiliate or referral partnerships. Third-party advertisements appearing on this
              site are served automatically by advertising vendors and are clearly distinguishable from calculator
              outputs.
            </p>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              The appearance of third-party advertisements or sponsored placements on calctax.in does not represent an
              endorsement, guarantee, or recommendation of any financial product, bank, tax software, or service. Users
              should independently verify all terms before engaging with third-party advertisers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              4. External Links &amp; Limitation of Liability
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              calctax.in may reference or link to external government portals or third-party websites for user
              convenience. We have no control over the content, availability, or privacy practices of external sites
              and accept no liability for any loss, tax penalty, interest, or damage arising directly or indirectly
              from reliance on estimates generated on this website.
            </p>
          </section>

          <section className="space-y-2 pt-2 border-t border-slate-200 text-sm text-slate-600">
            <p>
              Questions regarding this Disclaimer may be directed to{' '}
              <a href="mailto:sumitroy2110@gmail.com" className="text-violet-700 hover:underline font-medium">
                sumitroy2110@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    );
  }

  // 4. PRIVACY POLICY (/privacy-policy) — Required for Google AdSense & Monetization Compliance
  if (path === '/privacy-policy') {
    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {renderBackNav()}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-9 space-y-6">
          <header className="space-y-2.5 border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span className="text-violet-700 font-semibold">Privacy &amp; Cookie Policy</span>
              <span aria-hidden="true">·</span>
              <span>Google AdSense Compliant</span>
              <span aria-hidden="true">·</span>
              <span>Effective Date: {LAST_UPDATED_LABEL}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Privacy Policy – calctax.in
            </h1>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              At <strong>Tax Calculator (calctax.in)</strong>, accessible from{' '}
              <span className="font-medium text-slate-900">https://calctax.in</span>, safeguarding visitor privacy is
              a core priority. This Privacy Policy explains what information is collected, how browser-based
              calculations work, and how Google AdSense and advertising cookies operate on our website.
            </p>
          </header>

          <section className="space-y-2.5 bg-violet-50/70 border border-violet-200 rounded-xl p-5">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-violet-700 shrink-0" />
              <span>1. Calculator Inputs Are Processed Locally (Never Stored)</span>
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              All salary figures, rent amounts, Fixed Deposit interest values, HRA details, and EPF balances you enter
              into our calculators are computed <strong>100% locally in your web browser</strong> using client-side
              JavaScript. We do not transmit, log, sell, or store your personal financial calculation entries on any
              server or database.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              2. Information Automatically Collected (Log Files &amp; Analytics)
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              Like most standard websites, our hosting infrastructure (Vercel) and analytics tools may automatically
              record non-personally-identifying technical information in server log files. This may include Internet
              Protocol (IP) addresses, browser type, device category, Internet Service Provider (ISP), referring/exit
              pages, and timestamps. This data is used solely to monitor site performance, detect abuse, and analyze
              aggregated traffic trends.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              3. Google AdSense, DoubleClick Cookies &amp; Third-Party Ad Partners
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              <strong>calctax.in</strong> uses <strong>Google AdSense</strong> and may work with other third-party
              advertising networks to display relevant advertisements to visitors:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700 text-[15px] leading-relaxed">
              <li>
                <strong>Third-Party Cookies:</strong> Third-party vendors, including Google, use cookies (such as
                Google&apos;s advertising cookies) and web beacons to serve ads based on a user&apos;s prior visits to{' '}
                <strong>calctax.in</strong> or other websites on the internet.
              </li>
              <li>
                <strong>Personalized Advertising Opt-Out:</strong> Google&apos;s use of advertising cookies enables it
                and its partners to serve ads to users based on their visit to our site and/or other sites. You may
                opt out of personalized advertising at any time by visiting{' '}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-700 hover:underline font-medium"
                >
                  Google Ads Settings (google.com/settings/ads)
                </a>{' '}
                or opt out of third-party vendor cookie usage via{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-700 hover:underline font-medium"
                >
                  aboutads.info/choices
                </a>
                .
              </li>
              <li>
                <strong>No Control Over Third-Party Cookies:</strong> calctax.in does not have access to or control
                over cookies placed directly by third-party advertisers. You may also disable cookies globally through
                your individual browser settings.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              4. Voluntary Contact Information
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              If you contact us directly via email at{' '}
              <a href="mailto:sumitroy2110@gmail.com" className="text-violet-700 hover:underline">
                sumitroy2110@gmail.com
              </a>
              , we will receive your name, email address, and message contents solely to respond to your inquiry. We
              do not sell, rent, or distribute visitor email addresses to third-party marketers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              5. User Data Protection Rights &amp; Children&apos;s Privacy
            </h2>
            <p className="text-slate-700 text-[15px] leading-relaxed">
              Depending on your jurisdiction (including India&apos;s Digital Personal Data Protection Act, GDPR, or
              CCPA), you have the right to request access, correction, or deletion of any personal communication you
              have sent us. Additionally, calctax.in does not knowingly collect any Personal Identifiable Information
              from children under the age of 13.
            </p>
          </section>

          <section className="space-y-2 pt-2 border-t border-slate-200 text-sm text-slate-600">
            <p>
              <strong>Consent &amp; Updates:</strong> By using calctax.in, you agree to this Privacy Policy. For
              privacy questions, write to{' '}
              <a href="mailto:sumitroy2110@gmail.com" className="text-violet-700 hover:underline font-medium">
                sumitroy2110@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    );
  }

  // 5. TERMS & CONDITIONS (/terms-and-conditions)
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {renderBackNav()}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-9 space-y-6">
        <header className="space-y-2.5 border-b border-slate-200 pb-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
            <span className="text-violet-700 font-semibold">Terms of Service</span>
            <span aria-hidden="true">·</span>
            <span>calctax.in</span>
            <span aria-hidden="true">·</span>
            <span>Last Updated: {LAST_UPDATED_LABEL}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Terms &amp; Conditions – calctax.in
          </h1>
          <p className="text-slate-600 text-[15px] leading-relaxed">
            Welcome to <strong>Tax Calculator (calctax.in)</strong>. By accessing or using this website, you agree to
            be bound by these Terms and Conditions, along with our{' '}
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="text-violet-700 font-semibold hover:underline"
            >
              Privacy Policy
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => onNavigate('/disclaimer')}
              className="text-violet-700 font-semibold hover:underline"
            >
              Disclaimer
            </button>
            . If you do not agree with any part of these terms, please discontinue using the website.
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-violet-700 shrink-0" />
            <span>1. Permitted Use &amp; License</span>
          </h2>
          <p className="text-slate-700 text-[15px] leading-relaxed">
            You are granted a limited, non-exclusive, revocable license to use the tax calculators, PDF summary
            downloads, and educational tax guides on <strong>calctax.in</strong> for personal, non-commercial, or
            internal informational review. You agree not to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-[15px]">
            <li>Republish, scrape, mirror, or redistribute full guides or calculator source code without written permission.</li>
            <li>Use automated bots, excessive scraping, or DDoS scripts that impair website availability.</li>
            <li>Misrepresent estimates generated by calctax.in as certified statutory tax filings.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            2. Accuracy of Estimates &amp; User Responsibility
          </h2>
          <p className="text-slate-700 text-[15px] leading-relaxed">
            Calculations provided for FY 2026-27 (AY 2027-28) rely on standard Income Tax Act provisions and the inputs
            you supply. You are solely responsible for verifying final tax deductions, TDS deposits (Form 26AS / AIS),
            and EPF claims against official government portals or with a qualified tax professional before acting on
            any result.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            3. Intellectual Property Rights
          </h2>
          <p className="text-slate-700 text-[15px] leading-relaxed">
            Unless otherwise stated, the branding, layout, custom calculator logic, graphics, and original editorial
            guides on <strong>calctax.in</strong> are the intellectual property of Sumit Roy (calctax.in). Generated
            PDF calculation summaries may be saved and shared freely for your personal or workplace reference.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            4. Third-Party Advertisements &amp; External Services
          </h2>
          <p className="text-slate-700 text-[15px] leading-relaxed">
            calctax.in displays advertisements served by Google AdSense and other monetization partners and may contain
            outbound links to third-party services. Any interactions, purchases, or agreements between you and
            advertisers found on calctax.in are strictly between you and the respective third party. We are not
            responsible for any loss or dispute arising from third-party offers.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            5. Limitation of Liability &amp; Warranties
          </h2>
          <p className="text-slate-700 text-[15px] leading-relaxed">
            All tools and content on calctax.in are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo;
            basis without warranties of any kind, express or implied. In no event shall calctax.in or its publisher
            be liable for any direct, indirect, incidental, or consequential damages resulting from the use or
            inability to use this website.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            6. Governing Law &amp; Changes to Terms
          </h2>
          <p className="text-slate-700 text-[15px] leading-relaxed">
            These Terms and Conditions are governed by and construed in accordance with the laws of India, with
            jurisdiction subject to the competent courts in West Bengal, India. We reserve the right to update these
            Terms at any time without prior notice; continued use of the site constitutes acceptance of the revised
            terms.
          </p>
        </section>

        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
          <p>
            Questions? Contact{' '}
            <a href="mailto:sumitroy2110@gmail.com" className="text-violet-700 hover:underline font-medium">
              sumitroy2110@gmail.com
            </a>
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/guides')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 hover:underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Read EPF Withdrawal Guide</span>
          </button>
        </div>
      </div>
    </article>
  );
};
