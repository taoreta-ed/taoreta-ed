import { ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid';
import IconWithTooltip from './IconWithTooltip';
import { techIcons } from '../data/skills';

const ProjectCard = ({ title, description, highlights, tech, url, linkLabel }) => (
    <article className="glass-2 glass-interactive flex h-full flex-col p-6">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-secondary mt-3 flex-1 text-[15px] leading-relaxed">{description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
            {highlights.map((item) => (
                <li key={item} className="badge badge-accent">
                    {item}
                </li>
            ))}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                {tech.map((name) => (
                    <IconWithTooltip key={name} IconComponent={techIcons[name]} title={name} size={20} />
                ))}
            </div>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-glass btn-sm">
                {linkLabel}
                <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
            </a>
        </div>
    </article>
);

export default ProjectCard;
