import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import ProjectVisual from './ProjectVisual.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Projects.css';

export default function ProjectCard({ project }) {
  const { t } = useContent();
  return (
    <Reveal className={`project p--${project.tint}`}>
      <div className="project__media">
        <div className="browser">
          <div className="browser__bar">
            <span className="browser__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="browser__url">{project.url}</span>
          </div>
          <div className="browser__body">
            <ProjectVisual project={project} />
          </div>
        </div>

        <div className="project__work">
          <p className="project__contrib-label">{t.ui.workLabel}</p>
          <ul
            className={`project__contrib${
              project.detailed ? ' project__contrib--grid' : ''
            }`}
          >
            {project.contributions.map((contribution) => (
              <li key={contribution}>
                <Icon name="check" size={15} />
                <span>{contribution}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="project__info">
        <p className="project__num">{t.ui.projectWord} {project.number}</p>
        <h3 className="project__name">{project.name}</h3>
        <p className="project__category">{project.category}</p>
        <div className="project__meta">
          <span className="project__role">
            <Icon name="briefcase" size={14} />
            {project.role}
          </span>
          {project.period ? (
            <span className="project__period">{project.period}</span>
          ) : null}
        </div>
        <p className="project__desc">{project.description}</p>

        {project.stack.length > 0 && (
          <ul className="project__stack" aria-label="Technologies used">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="project__highlights">
          <p className="project__highlights-label">{t.ui.platformHighlights}</p>
          <ul className="project__highlights-list">
            {(project.highlights || []).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        {(project.links.live || project.links.github) && (
          <div className="project__links">
            {project.links.live ? (
              <a
                className="btn btn--primary btn--sm"
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.ui.liveDemo} <Icon name="arrowUpRight" size={15} />
              </a>
            ) : null}
            {project.links.github ? (
              <a
                className="btn btn--ghost btn--sm"
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" size={15} /> GitHub
              </a>
            ) : null}
          </div>
        )}
      </div>
    </Reveal>
  );
}
