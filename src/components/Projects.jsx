import { useLang } from '../i18n/LanguageContext';
import ProjectCard from './ProjectCard';
import Section from './Section';

const Projects = () => {
    const { t } = useLang();
    const { projects } = t;

    return (
        <Section id="projects" kicker={projects.kicker} title={projects.title}>
            <div className="grid gap-5 md:grid-cols-2">
                {projects.items.map((project) => (
                    <ProjectCard key={project.id} {...project} linkLabel={projects.viewRepo} />
                ))}
            </div>
        </Section>
    );
};

export default Projects;
