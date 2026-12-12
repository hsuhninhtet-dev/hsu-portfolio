import MapVisual from './visuals/MapVisual.jsx';
import StartVisual from './visuals/StartVisual.jsx';
import OnionVisual from './visuals/OnionVisual.jsx';
import PlanVisual from './visuals/PlanVisual.jsx';

/**
 * ProjectVisual — renders a project's preview.
 * If the project defines a `screenshot` path (a file inside public/),
 * the real screenshot is shown; otherwise the faithful SVG mock is used.
 */
export default function ProjectVisual({ project }) {
  if (project.screenshot) {
    return (
      <img
        className="project-screenshot"
        src={project.screenshot}
        alt={`${project.name} — product screenshot`}
        loading="lazy"
      />
    );
  }

  switch (project.visual) {
    case 'map':
      return <MapVisual />;
    case 'start':
      return <StartVisual />;
    case 'onion':
      return <OnionVisual />;
    case 'plan':
      return <PlanVisual />;
    default:
      return <MapVisual />;
  }
}

