import { useLang } from '../i18n/LanguageContext';
import Section from './Section';

const Education = () => {
    const { t } = useLang();
    const { education } = t;

    return (
        <Section id="education" kicker={education.kicker} title={education.title}>
            <div className="grid gap-4 md:grid-cols-2">
                {education.items.map((item) => (
                    <article key={item.school} className="glass-1 p-5 sm:p-6">
                        <h3 className="font-semibold">{item.school}</h3>
                        <p className="text-secondary mt-1 text-[15px]">{item.degree}</p>
                        <p className="badge mt-4">{item.status}</p>
                    </article>
                ))}
            </div>
        </Section>
    );
};

export default Education;
