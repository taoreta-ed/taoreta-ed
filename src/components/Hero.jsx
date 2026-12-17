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
            <div className="glass-3 mx-auto grid w-full max-w-5xl items-center gap-8 p-6 sm:p-10 md:grid-cols-[1fr_auto]">
                <div className="order-2 md:order-1">
                    <p className="section-kicker mb-3">{hero.kicker}</p>
                    <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{hero.name}</h1>
                    <p className="text-accent mt-3 text-base font-medium sm:text-lg">{hero.role}</p>
                    <p className="text-secondary mt-5 max-w-2xl text-[15px] leading-relaxed">{hero.summary}</p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                        {hero.interests.map((interest) => (
                            <li key={interest} className="badge badge-accent">
                                {interest}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            <LinkedinPlain size={16} aria-hidden="true" />
                            {hero.cta.linkedin}
                        </a>
                        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                            <GithubOriginal size={16} aria-hidden="true" />
                            {hero.cta.github}
                        </a>
                    </div>
                </div>

                <div className="order-1 flex justify-center md:order-2">
                    <div className="glass-1 p-2" style={{ borderRadius: 'var(--misty-radius-lg)' }}>
                        <img
                            src={`${import.meta.env.BASE_URL}media/Knight.webp`}
                            alt={hero.avatarAlt}
                            width="224"
                            height="224"
                            className="h-40 w-40 object-cover sm:h-56 sm:w-56"
                            style={{ borderRadius: 'var(--misty-radius-md)' }}
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Hero;
