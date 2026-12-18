import { useLang } from '../i18n/LanguageContext';
import Section from './Section';

const Education = () => {
    const { t } = useLang();
    const { education } = t;

    return (
        <Section id="education" kicker={education.kicker} title={education.title}>
            <div className="grid gap-4 md:grid-cols-2">
                {education.items.map((item) => (
                    <misty-surface key={item.school} elevation="1" padding="lg">
                        <article>
                            <h3 className="font-semibold">{item.school}</h3>
                            <p className="mt-1 text-[15px] text-ink-2">{item.degree}</p>
                            <div className="mt-4">
                                <misty-badge>{item.status}</misty-badge>
                            </div>
                        </article>
                    </misty-surface>
                ))}
            </div>
        </Section>
    );
};

export default Education;
