import GithubOriginal from 'devicons-react/icons/GithubOriginal';
import LinkedinPlain from 'devicons-react/icons/LinkedinPlain';
import { useLang } from '../i18n/LanguageContext';

const LINKS = {
    linkedin: 'https://www.linkedin.com/in/taoreta-ed/',
    github: 'https://github.com/taoreta-ed',
};

const Hero = () => {
    const { t } = useLang();
    const { hero } = t;

    return (
        <header id="about" className="px-4 pb-6 pt-10 sm:pt-16">
            <misty-surface elevation="2" padding="lg" class="mx-auto block w-full max-w-5xl">
                <div className="grid items-center gap-8 sm:p-4 md:grid-cols-[1fr_auto]">
                    <div className="order-2 md:order-1">
                        <p className="section-kicker mb-3">{hero.kicker}</p>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{hero.name}</h1>
                        <p className="mt-3 text-base font-medium text-accent-text sm:text-lg">{hero.role}</p>
                        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-2">{hero.summary}</p>

                        <ul className="mt-5 flex flex-wrap gap-2">
                            {hero.interests.map((interest) => (
                                <li key={interest}>
                                    <misty-badge variant="accent">{interest}</misty-badge>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <misty-button variant="primary" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                                <LinkedinPlain size={16} color="currentColor" aria-hidden="true" />
                                {hero.cta.linkedin}
                            </misty-button>
                            <misty-button variant="glass" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                                <GithubOriginal size={16} className="icon-mono" aria-hidden="true" />
                                {hero.cta.github}
                            </misty-button>
                        </div>
                    </div>

                    {/* Superficie anidada: Misty reduce su opacidad y quita su desenfoque */}
                    <div className="order-1 flex justify-center md:order-2">
                        <misty-surface elevation="1" padding="sm">
                            <img
                                src={`${import.meta.env.BASE_URL}media/Knight.webp`}
                                alt={hero.avatarAlt}
                                width="224"
                                height="224"
                                className="block h-40 w-40 rounded-misty-sm object-cover sm:h-56 sm:w-56"
                            />
                        </misty-surface>
                    </div>
                </div>
            </misty-surface>
        </header>
    );
};

export default Hero;
