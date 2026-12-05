import { useState, useEffect } from 'react';
import { Header, CalculatorTab, TdsSubTab } from './components/Header';
import { CalculatorWorkspace } from './components/CalculatorWorkspace';
import { PillarSeoSection } from './components/PillarSeoSection';
import { ClusterLinksGrid } from './components/ClusterLinksGrid';
import { SubPages } from './components/SubPages';
import { AuthorBox } from './components/AuthorBox';
import { Footer } from './components/Footer';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, getPageSeo, isValidRoute } from './data/pageSeo';

function resolveInitialTool(path: string): { tab: CalculatorTab; sub: TdsSubTab } {
  if (path === '/hra-exemption-calculator') return { tab: 'hra', sub: 'salary' };
  if (path === '/epf-interest-calculator' || path === '/pf-withdrawal-guide') {
    return { tab: 'epf', sub: 'salary' };
  }
  if (path === '/tds-on-fd-calculator' || path === '/form-15g-pf-withdrawal') {
    return { tab: 'tds', sub: 'fd' };
  }
  if (path === '/tds-on-rent-calculator') return { tab: 'tds', sub: 'rent' };
  return { tab: 'tds', sub: 'salary' };
}

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
  return isValidRoute(cleaned) ? cleaned : '/';
}

export default function App() {
  const initialPath =
    typeof window !== 'undefined' ? normalizePath(window.location.pathname || '/') : '/';
  const initialTools = resolveInitialTool(initialPath);

  const [currentPath, setCurrentPath] = useState<string>(initialPath);
  const [activeTab, setActiveTab] = useState<CalculatorTab>(initialTools.tab);
  const [tdsSubTab, setTdsSubTab] = useState<TdsSubTab>(initialTools.sub);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname || '/');
      setCurrentPath(nextPath);
      const resolved = resolveInitialTool(nextPath);
      setActiveTab(resolved.tab);
      setTdsSubTab(resolved.sub);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Apply per-page Demo SEO metadata + canonical + dynamic JSON-LD
  useEffect(() => {
    const seo = getPageSeo(currentPath);
    const canonicalUrl = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;
    const ogImage = seo.ogImage || DEFAULT_OG_IMAGE;

    document.title = seo.title;

    const setMeta = (
      selector: string,
      attrName: 'name' | 'property',
      attrVal: string,
      content: string
    ) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    setMeta('meta[name="description"]', 'name', 'description', seo.description);
    setMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    setMeta('meta[name="robots"]', 'name', 'robots', seo.robots || 'index, follow');

    setMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType || 'website');
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    // Dynamic per-page JSON-LD (WebPage + BreadcrumbList)
    const ldId = 'page-seo-jsonld';
    let ldScript = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = ldId;
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
    ];
    if (seo.path !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.breadcrumbLabel,
        item: canonicalUrl,
      });
    }

    const pageSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': seo.schemaType,
          name: seo.title,
          description: seo.description,
          url: canonicalUrl,
          inLanguage: 'en-IN',
          image: ogImage,
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
      ],
    };
    ldScript.textContent = JSON.stringify(pageSchema);
  }, [currentPath]);

  const handleNavigate = (path: string, tool?: CalculatorTab, sub?: TdsSubTab) => {
    const normalized = normalizePath(path);
    const resolved = resolveInitialTool(normalized);
    setActiveTab(tool ?? resolved.tab);
    setTdsSubTab(sub ?? resolved.sub);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F5F3FF] text-slate-900 overflow-x-hidden">
      {/* Subtle Light-Violet Backdrop with Medium-Size Rupee (₹) Symbol Watermark Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 z-0 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Ctext x='90' y='110' text-anchor='middle' font-family='Plus Jakarta Sans, Arial, sans-serif' font-size='64' font-weight='700' fill='%237C3AED' transform='rotate(-15 90 90)'%3E%E2%82%B9%3C/text%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px 180px',
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col">
        <Header currentPath={currentPath} onNavigate={handleNavigate} />

        <main className="flex-1">
          {currentPath === '/' ? (
            <>
              <CalculatorWorkspace
                activeTab={activeTab}
                onTabChange={setActiveTab}
                tdsSubTab={tdsSubTab}
                onTdsSubTabChange={setTdsSubTab}
                onNavigate={handleNavigate}
              />
              <ClusterLinksGrid onNavigate={handleNavigate} />
              <PillarSeoSection onNavigate={handleNavigate} />
            </>
          ) : (
            <SubPages
              path={currentPath}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              tdsSubTab={tdsSubTab}
              onTdsSubTabChange={setTdsSubTab}
              onNavigate={handleNavigate}
            />
          )}

          {/* Author Box & Mandatory Financial Disclaimer on EVERY page */}
          <AuthorBox onNavigate={handleNavigate} />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}
