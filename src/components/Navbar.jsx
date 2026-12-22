import { MoonIcon, SunIcon } from '@heroicons/react/20/solid';
import { useLang } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';

const LANGS = ['es', 'en'];

const Navbar = () => {
    const { lang, setLang, t } = useLang();
    const { theme, toggleTheme, forced } = useTheme();
    const themeLabel = theme === 'dark' ? t.nav.toLight : t.nav.toDark;
    const ThemeIcon = theme === 'dark' ? SunIcon : MoonIcon;
    const links = [
        { href: '#about', label: t.nav.about },
        { href: '#experience', label: t.nav.experience },
        { href: '#projects', label: t.nav.projects },
        { href: '#skills', label: t.nav.skills },
    ];

    return (
        <nav className="sticky top-3 z-30 px-4 pt-3 sm:top-4">
            {/* Misty: elevation 3 para cabeceras fijas */}
            <misty-surface elevation="3" padding="sm" class="mx-auto block w-full max-w-5xl">
                <div className="flex items-center justify-between gap-3">
                    <a href="#about" className="flex items-center gap-2.5 font-semibold" aria-label="Taoreta">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 32 32"
                            className="h-7 w-7 text-accent"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M5.5 11.5Q6.5 8 10.5 8H26.5" />
                            <path d="M17 8V21.5Q17 26 21.5 26" />
                        </svg>
                        <span className="hidden text-[15px] sm:inline">Taoreta</span>
                    </a>

                    <ul className="hidden items-center gap-1 md:flex">
                        {links.map((link) => (
                            <li key={link.href}>
                                <misty-button variant="ghost" size="sm" href={link.href}>
                                    {link.label}
                                </misty-button>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-1">
                        {!forced && (
                            <button
                                type="button"
                                onClick={toggleTheme}
                                aria-label={themeLabel}
                                title={themeLabel}
                                className="btn btn-ghost btn-sm"
                            >
                                <ThemeIcon className="h-5 w-5" aria-hidden="true" />
                            </button>
                        )}
                        <div role="group" aria-label={t.nav.languageLabel} className="flex items-center gap-1">
                            {LANGS.map((code) => (
                                <button
                                    key={code}
                                    type="button"
                                    onClick={() => setLang(code)}
                                    aria-pressed={lang === code}
                                    className="btn btn-ghost btn-sm uppercase"
                                >
                                    {code}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </misty-surface>
        </nav>
    );
};

export default Navbar;
