import GithubOriginal from 'devicons-react/icons/GithubOriginal';
import LinkedinPlain from 'devicons-react/icons/LinkedinPlain';
import { useLang } from '../i18n/LanguageContext';

const Footer = () => {
    const { t } = useLang();

    return (
        <footer className="px-4 pb-8 pt-4">
            <misty-surface elevation="1" padding="md" class="mx-auto block w-full max-w-5xl">
                <div className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
                    <div className="text-center sm:text-left">
                        <p className="font-semibold">Taoreta · Eduardo Castro</p>
                        <p className="mt-0.5 text-xs text-ink-3">{t.footer.builtWith}</p>
                    </div>
                    <div className="flex items-center gap-1">
                        <a
                            href="https://github.com/taoreta-ed/taoreta-ed"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                        >
                            {t.footer.source}
                        </a>
                        <a
                            href="https://github.com/taoreta-ed"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                            aria-label="GitHub"
                        >
                            <GithubOriginal size={16} className="icon-mono" aria-hidden="true" />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/taoreta-ed/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                            aria-label="LinkedIn"
                        >
                            <LinkedinPlain size={16} aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </misty-surface>
        </footer>
    );
};

export default Footer;
