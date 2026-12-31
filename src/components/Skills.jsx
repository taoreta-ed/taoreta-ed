import { CheckBadgeIcon } from '@heroicons/react/20/solid';
import { useLang } from '../i18n/LanguageContext';
import { skillGroups, techIconClass, techIcons } from '../data/skills';
import Section from './Section';

const SkillChip = ({ label, Icon, iconClass }) => (
    <li className="chip">
        {Icon && <Icon size={16} className={iconClass} aria-hidden="true" />}
        {label}
    </li>
);

const GroupTitle = ({ children }) => (
    <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-ink-3">{children}</h3>
);

const Skills = () => {
    const { t } = useLang();
    const { skills, certification, languages } = t;

    return (
        <Section id="skills" kicker={skills.kicker} title={skills.title}>
            <div className="grid gap-4 md:grid-cols-2">
                {skillGroups.map((group, index) => (
                    <misty-surface
                        key={group.id}
                        elevation="1"
                        padding="lg"
                        // Con un número impar de grupos, el último ocupa todo el ancho
                        class={skillGroups.length % 2 === 1 && index === skillGroups.length - 1 ? 'md:col-span-2' : undefined}
                    >
                        <article>
                            <GroupTitle>{skills.groups[group.id]}</GroupTitle>
                            <ul className="flex flex-wrap gap-2">
                                {group.items.map((item) => {
                                    const label = typeof item === 'string' ? item : skills.items[item.key];
                                    const iconKey = typeof item === 'string' ? item : item.icon;
                                    return (
                                        <SkillChip
                                            key={label}
                                            label={label}
                                            Icon={techIcons[iconKey]}
                                            iconClass={techIconClass[iconKey]}
                                        />
                                    );
                                })}
                            </ul>
                        </article>
                    </misty-surface>
                ))}
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[2fr_1fr]">
                <misty-surface elevation="2" padding="lg">
                    <article>
                        <p className="section-kicker mb-2">{certification.kicker}</p>
                        <ul className="space-y-6">
                            {certification.items.map((item) => (
                                <li key={item.name}>
                                    <h3 className="flex items-center gap-2 text-lg font-semibold">
                                        <CheckBadgeIcon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                                        {item.name}
                                    </h3>
                                    <ul className="mt-3 flex flex-wrap gap-2">
                                        {item.details.map((detail) => (
                                            <li key={detail}>
                                                <misty-badge tone="success">{detail}</misty-badge>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                    </article>
                </misty-surface>

                <misty-surface elevation="2" padding="lg">
                    <article>
                        <GroupTitle>{languages.title}</GroupTitle>
                        <dl className="space-y-3">
                            {languages.items.map((item) => (
                                <div key={item.name} className="flex items-center justify-between gap-3">
                                    <dt className="font-medium">{item.name}</dt>
                                    <dd>
                                        <misty-badge tone="accent" variant="plain" dot>
                                            {item.level}
                                        </misty-badge>
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </article>
                </misty-surface>
            </div>
        </Section>
    );
};

export default Skills;
