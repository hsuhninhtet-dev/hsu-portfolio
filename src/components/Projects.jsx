import ProjectCard from './ProjectCard.jsx';
import SectionHeading from './SectionHeading.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Projects.css';

export default function Projects() {
  const { t } = useContent();
  return (
    <section id="projects" className="section section--alt projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          index="05"
          eyebrow={t.headings.projects.eyebrow}
          title={t.headings.projects.title}
          lead={t.headings.projects.lead}
        />

        <div className="projects__list">
          {t.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
