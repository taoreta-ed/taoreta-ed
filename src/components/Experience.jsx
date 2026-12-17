import { useLang } from '../i18n/LanguageContext';
import Section from './Section';

const Experience = () => {
    const { t } = useLang();
    const { experience } = t;

    return (
        <Section id="experience" kicker={experience.kicker} title={experience.title}>
            <ol className="relative space-y-6 border-l pl-6 sm:pl-8" style={{ borderColor: 'rgba(var(--misty-accent-rgb), 0.28)' }}>
                {experience.items.map((item) => (
                    <li key={item.company} className="relative">
                        <span
                            aria-hidden="true"
                            className="absolute -left-[31px] top-6 h-3 w-3 rounded-full sm:-left-[39px]"
                            style={{
                                background: 'var(--misty-accent-base)',
                                boxShadow: '0 0 0 4px rgba(var(--misty-accent-rgb), 0.16)',
                            }}
                        />
                        <article className="glass-1 glass-interactive p-5 sm:p-6">
                            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                                <div>
                                    <h3 className="text-lg font-semibold">{item.company}</h3>
                                    <p className="text-accent text-sm font-medium">{item.role}</p>
                                </div>
                                <time className="text-muted text-sm font-medium">{item.period}</time>
                            </div>
                            <ul className="text-secondary mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed marker:text-iris-500">
                                {item.bullets.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                ))}
                            </ul>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {item.tags.map((tag) => (
                                    <li key={tag} className="badge">
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </li>
                ))}
            </ol>
        </Section>
    );
};

export default Experience;
