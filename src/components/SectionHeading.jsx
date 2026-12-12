import Reveal from './Reveal.jsx';

/**
 * SectionHeading — consistent numbered eyebrow + title + lead paragraph.
 */
export default function SectionHeading({ id, index, eyebrow, title, lead }) {
  return (
    <div className="section-head">
      <Reveal as="p" className="eyebrow">
        <span className="eyebrow__num" aria-hidden="true">
          {index}
        </span>
        <span className="eyebrow__line" aria-hidden="true" />
        {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={90} className="section-title" id={id}>
        {title}
      </Reveal>
      {lead ? <Reveal as="p" delay={170} className="section-lead">{lead}</Reveal> : null}
    </div>
  );
}
