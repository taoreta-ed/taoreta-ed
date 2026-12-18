import { useLang } from '../i18n/LanguageContext';
import Section from './Section';

const Experience = () => {
    const { t } = useLang();
    const { experience } = t;

    return (
        <Section id="experience" kicker={experience.kicker} title={experience.title}>
            <ol className="relative space-y-6 border-l-2 pl-6 sm:pl-8" style={{ borderColor: 'var(--misty-accent-light-3)' }}>
                {experience.items.map((item) => (
                    <li key={item.company} className="relative">
                        <span
                            aria-hidden="true"
                            className="absolute -left-[32px] top-6 h-3 w-3 rounded-full bg-accent sm:-left-[40px]"
                            style={{ boxShadow: '0 0 0 4px var(--misty-accent-light-2)' }}
                        />
                        <misty-surface elevation="2" padding="lg">
                            <article>
                                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                                    <div>
                                        <h3 className="text-lg font-semibold">{item.company}</h3>
                                        <p className="text-sm font-medium text-accent-text">{item.role}</p>
                                    </div>
                                    <time className="text-sm font-medium text-ink-3">{item.period}</time>
                                </div>
                                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-2 marker:text-accent">
                                    {item.bullets.map((bullet) => (
                                        <li key={bullet}>{bullet}</li>
                                    ))}
                                </ul>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {item.tags.map((tag) => (
                                        <li key={tag}>
                                            <misty-badge>{tag}</misty-badge>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </misty-surface>
                    </li>
                ))}
            </ol>
        </Section>
    );
};

export default Experience;
