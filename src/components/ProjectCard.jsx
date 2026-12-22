import { ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid';
import IconWithTooltip from './IconWithTooltip';
import { techIcons } from '../data/skills';

const ProjectCard = ({ title, description, highlights, tech, url, linkLabel }) => (
    <misty-surface elevation="2" padding="lg">
        <article className="flex h-full flex-col">
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-2">{description}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
                {highlights.map((item) => (
                    <li key={item}>
                        <misty-badge variant="accent">{item}</misty-badge>
                    </li>
                ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    {tech.map((name) => (
                        <IconWithTooltip key={name} IconComponent={techIcons[name]} title={name} size={20} />
                    ))}
                </div>
                <misty-button variant="tinted" size="sm" href={url} target="_blank" rel="noopener noreferrer">
                    {linkLabel}
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
                </misty-button>
            </div>
        </article>
    </misty-surface>
);

export default ProjectCard;
