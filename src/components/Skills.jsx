import { CheckBadgeIcon } from '@heroicons/react/20/solid';
import { useLang } from '../i18n/LanguageContext';
import { skillGroups, techIcons } from '../data/skills';
import Section from './Section';

const SkillChip = ({ label, Icon }) => (
    <li className="badge h-8 gap-2 px-3 text-[13px] font-medium" style={{ color: 'var(--misty-text-primary)' }}>
        {Icon && <Icon size={16} aria-hidden="true" />}
        {label}
    </li>
);

const Skills = () => {
    const { t } = useLang();
    const { skills, certification, languages } = t;

    return (
        <Section id="skills" kicker={skills.kicker} title={skills.title}>
            <div className="grid gap-4 md:grid-cols-2">
                {skillGroups.map((group) => (
                    <article key={group.id} className="glass-1 p-5 sm:p-6">
                        <h3 className="text-muted mb-4 text-xs font-semibold uppercase tracking-wider">
                            {skills.groups[group.id]}
                        </h3>
                        <ul className="flex flex-wrap gap-2">
                            {group.items.map((item) => {
                                const label = typeof item === 'string' ? item : skills.items[item.key];
                                const iconKey = typeof item === 'string' ? item : item.icon;
                                return <SkillChip key={label} label={label} Icon={techIcons[iconKey]} />;
                            })}
                        </ul>
                    </article>
                ))}
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[2fr_1fr]">
                <article className="glass-2 p-5 sm:p-6">
                    <p className="section-kicker mb-2">{certification.kicker}</p>
                    <h3 className="flex items-center gap-2 text-lg font-semibold">
                        <CheckBadgeIcon className="h-5 w-5 text-iris-500" aria-hidden="true" />
                        {certification.name}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {certification.modules.map((module) => (
                            <li key={module} className="badge badge-success">
                                {module}
                            </li>
                        ))}
                    </ul>
                </article>

                <article className="glass-2 p-5 sm:p-6">
                    <h3 className="text-muted mb-4 text-xs font-semibold uppercase tracking-wider">{languages.title}</h3>
                    <dl className="space-y-3">
                        {languages.items.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-3">
                                <dt className="font-medium">{item.name}</dt>
                                <dd className="badge badge-accent">{item.level}</dd>
                            </div>
                        ))}
                    </dl>
                </article>
            </div>
        </Section>
    );
};

export default Skills;
