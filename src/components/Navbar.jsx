import { useLang } from '../i18n/LanguageContext';

const LANGS = ['es', 'en'];

const Navbar = () => {
    const { lang, setLang, t } = useLang();
    const links = [
        { href: '#about', label: t.nav.about },
        { href: '#experience', label: t.nav.experience },
        { href: '#projects', label: t.nav.projects },
        { href: '#skills', label: t.nav.skills },
    ];

    return (
        <nav className="sticky top-3 z-30 px-4 pt-3 sm:top-4">
            <div className="glass-2 mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-3 py-2">
                <a href="#about" className="flex items-center gap-2.5 font-semibold" aria-label="Taoreta">
                    <span
                        aria-hidden="true"
                        className="h-7 w-7 rounded-misty-md"
                        style={{
                            background: 'rgba(var(--misty-accent-rgb), 0.86)',
                            border: '1px solid rgba(var(--misty-accent-rgb), 0.92)',
                        }}
                    />
                    <span className="hidden text-[15px] sm:inline">Taoreta</span>
                </a>

                <ul className="hidden items-center gap-1 md:flex">
                    {links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="btn btn-ghost btn-sm">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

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
        </nav>
    );
};

export default Navbar;
