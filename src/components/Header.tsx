import { useState } from 'react';
import { Menu, Pencil, X } from 'lucide-react';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';
import { buildPath, SUPPORTED_LANGS } from '../utils/router';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Lang;
  subPath: string;
  showEditorControl?: boolean;
  onNavigate: (path: string) => void;
}

export function Header({
  lang,
  subPath,
  showEditorControl = false,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getUiStrings } = useSiteOverrides();
  const strings = getUiStrings(lang);

  const navItems = [
    { label: strings.nav.stay, target: 'stay' },
    { label: strings.nav.cars, target: 'cars' },
    { label: strings.nav.activities, target: 'activities' },
    { label: strings.nav.excursions, target: 'excursions' },
    { label: strings.nav.itineraries, target: 'itineraries' },
  ];

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6EC]/95 backdrop-blur-sm border-b border-[#E3D8BE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Logo */}
        <a
          href={buildPath(lang, '')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(buildPath(lang, ''));
          }}
          className="shrink-0 whitespace-nowrap"
          aria-label="Majestic Morocco Home"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: 5 concise single-line menu links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1F3A5F]"
        >
          {navItems.map((item) => {
            const fullPath = buildPath(lang, item.target);
            const isActive =
              subPath === item.target || subPath.startsWith(`${item.target}/`);
            return (
              <a
                key={item.target}
                href={fullPath}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(fullPath);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#8A6414] underline decoration-[#8A6414] font-semibold'
                    : 'text-[#1F3A5F] hover:text-[#8A6414] hover:underline'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (EN / ES / PT) + Site Editor link + Mobile menu trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 rounded-lg bg-[#F1EAD8] border border-[#D4C8AA]"
          >
            {SUPPORTED_LANGS.map((code) => {
              const active = code === lang;
              const targetPath = buildPath(code, subPath);
              return (
                <a
                  key={code}
                  href={targetPath}
                  hrefLang={code}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(targetPath);
                  }}
                  aria-current={active ? 'true' : undefined}
                  className={`px-2.5 py-1.5 min-h-[34px] inline-flex items-center justify-center text-xs font-semibold uppercase rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1F3A5F] text-[#FAF6EC]'
                      : 'text-[#1F3A5F] hover:text-[#8A6414]'
                  }`}
                >
                  {code.toUpperCase()}
                </a>
              );
            })}
          </div>

          {showEditorControl && (
            <a
              href={buildPath(lang, 'editor')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(buildPath(lang, 'editor'));
              }}
              aria-current={subPath === 'editor' ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                subPath === 'editor'
                  ? 'bg-[#1F3A5F] text-[#FAF6EC] border-[#1F3A5F]'
                  : 'bg-white text-[#1F3A5F] border-[#D4C8AA] hover:bg-[#F1EAD8]'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {lang === 'es'
                  ? 'Editar sitio'
                  : lang === 'pt'
                    ? 'Editar site'
                    : 'Edit Site'}
              </span>
            </a>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D4C8AA] bg-white text-[#1F3A5F] hover:bg-[#F1EAD8] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E3D8BE] bg-[#FAF6EC] px-4 py-4 space-y-1">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {[
              ...navItems,
              { label: strings.nav.guides, target: 'guides' },
              { label: strings.nav.about, target: 'about' },
              { label: strings.nav.contact, target: 'contact' },
              ...(showEditorControl
                ? [
                    {
                      label:
                        lang === 'es'
                          ? 'Editor del sitio'
                          : lang === 'pt'
                            ? 'Editor do site'
                            : 'Site Editor',
                      target: 'editor',
                    },
                  ]
                : []),
            ].map((item) => {
              const fullPath = buildPath(lang, item.target);
              const isActive =
                subPath === item.target || subPath.startsWith(`${item.target}/`);
              return (
                <a
                  key={item.target}
                  href={fullPath}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(fullPath);
                  }}
                  className={`px-3 py-2.5 min-h-[44px] flex items-center text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#1F3A5F] text-[#FAF6EC]'
                      : 'text-[#1F3A5F] hover:bg-[#F1EAD8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
