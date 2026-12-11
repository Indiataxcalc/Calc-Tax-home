import React from 'react';
import { CalculatorTab, TdsSubTab } from './Header';
import { BrandLogoMark } from '../lib/logos';

interface FooterProps {
  onNavigate: (path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, path: string, tool?: CalculatorTab, tdsSubTab?: TdsSubTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path, tool, tdsSubTab);
  };

  return (
    <footer className="bg-[#1A132F] text-violet-100/80 border-t border-violet-900/70 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-md"
              aria-label="calctax.in Home"
            >
              <BrandLogoMark id={3} size={30} />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Calc<span className="text-violet-300">Tax</span>
                <span className="text-xs font-semibold text-violet-400 ml-0.5">.in</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-violet-200/75 max-w-md leading-relaxed">
              Updated for FY 2026-27 as per Income Tax Act. Fast TDS, HRA Exemption, Tax Reduction, and EPF Interest
              calculators for Indian taxpayers.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-3">Calculators &amp; Guides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/tds-calculator"
                  onClick={(e) => go(e, '/tds-calculator', 'tds', 'salary')}
                  className="hover:text-white transition-colors"
                >
                  TDS Calculator New Tax Regime India 2027
                </a>
              </li>
              <li>
                <a
                  href="/tds-on-salary-calculator"
                  onClick={(e) => go(e, '/tds-on-salary-calculator', 'tds', 'salary')}
                  className="hover:text-white transition-colors"
                >
                  TDS on Salary Calculator
                </a>
              </li>
              <li>
                <a
                  href="/tds-on-fd-calculator"
                  onClick={(e) => go(e, '/tds-on-fd-calculator', 'tds', 'fd')}
                  className="hover:text-white transition-colors"
                >
                  TDS on FD Calculator
                </a>
              </li>
              <li>
                <a
                  href="/tds-on-rent-calculator"
                  onClick={(e) => go(e, '/tds-on-rent-calculator', 'tds', 'rent')}
                  className="hover:text-white transition-colors"
                >
                  Rent Tax Calculator India 2027
                </a>
              </li>
              <li>
                <a
                  href="/hra-exemption-calculator"
                  onClick={(e) => go(e, '/hra-exemption-calculator', 'hra')}
                  className="hover:text-white transition-colors"
                >
                  HRA Exemption Calculator
                </a>
              </li>
              <li>
                <a
                  href="/epf-interest-calculator"
                  onClick={(e) => go(e, '/epf-interest-calculator', 'epf')}
                  className="hover:text-white transition-colors"
                >
                  EPF Calculator
                </a>
              </li>
              <li>
                <a
                  href="/tds-rates-2026-27"
                  onClick={(e) => go(e, '/tds-rates-2026-27')}
                  className="hover:text-white transition-colors"
                >
                  TDS Rates Chart FY 2026-27
                </a>
              </li>
              <li>
                <a
                  href="/pf-withdrawal-guide"
                  onClick={(e) => go(e, '/pf-withdrawal-guide')}
                  className="hover:text-white transition-colors"
                >
                  PF Withdrawal Rules
                </a>
              </li>
              <li>
                <a
                  href="/form-15g-pf-withdrawal"
                  onClick={(e) => go(e, '/form-15g-pf-withdrawal')}
                  className="hover:text-white transition-colors"
                >
                  Form 15G &amp; 15H Guide
                </a>
              </li>
              <li>
                <a
                  href="/tds-vs-tcs"
                  onClick={(e) => go(e, '/tds-vs-tcs')}
                  className="hover:text-white transition-colors"
                >
                  TDS vs TCS Guide
                </a>
              </li>
              <li>
                <a
                  href="/ev-book"
                  onClick={(e) => go(e, '/ev-book')}
                  className="hover:text-white transition-colors"
                >
                  EV Charging Business eBook
                </a>
              </li>
            </ul>
          </div>

          {/* Information & Legal Section — Real anchor links styled as clean buttons */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-3">Information &amp; Legal</h3>
            <div className="flex flex-col items-start gap-2">
              <a
                href="/about-us"
                onClick={(e) => go(e, '/about-us')}
                className="w-full sm:w-auto px-3.5 py-2 text-left text-xs font-medium text-violet-100 bg-violet-950/80 hover:bg-violet-800/80 hover:text-white border border-violet-800/70 rounded-lg transition-colors"
              >
                About Us
              </a>
              <a
                href="/disclaimer"
                onClick={(e) => go(e, '/disclaimer')}
                className="w-full sm:w-auto px-3.5 py-2 text-left text-xs font-medium text-violet-100 bg-violet-950/80 hover:bg-violet-800/80 hover:text-white border border-violet-800/70 rounded-lg transition-colors"
              >
                Disclaimer
              </a>
              <a
                href="/contact-us"
                onClick={(e) => go(e, '/contact-us')}
                className="w-full sm:w-auto px-3.5 py-2 text-left text-xs font-medium text-violet-100 bg-violet-950/80 hover:bg-violet-800/80 hover:text-white border border-violet-800/70 rounded-lg transition-colors"
              >
                Contact Us
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => go(e, '/privacy-policy')}
                className="w-full sm:w-auto px-3.5 py-2 text-left text-xs font-medium text-violet-100 bg-violet-950/80 hover:bg-violet-800/80 hover:text-white border border-violet-800/70 rounded-lg transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => go(e, '/terms-and-conditions')}
                className="w-full sm:w-auto px-3.5 py-2 text-left text-xs font-medium text-violet-100 bg-violet-950/80 hover:bg-violet-800/80 hover:text-white border border-violet-800/70 rounded-lg transition-colors"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-violet-900/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-violet-300/75">
          <p>© 2026 calctax.in. Managed by Sumit Roy, Bamangachi, West Bengal.</p>
          <p>
            Email:{' '}
            <a href="mailto:sumitroy2110@gmail.com" className="text-violet-200 hover:underline">
              sumitroy2110@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
