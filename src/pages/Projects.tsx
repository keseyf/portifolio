import EmptyProjects from '../components/EmptyProjects'
import ProjectPreview from '../components/ProjectPreview'
import { projects, type Project } from '../data/projects'

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 9l6-6M4 3h5v5" />
    </svg>
  )
}

const statusLabel: Record<Project['status'], string> = {
  live: 'Em produção',
  wip: 'Em andamento',
  'coming soon': 'Em breve',
}

function Case({ project, index }: { project: Project; index: number }) {
  return (
    <li className="case">
      <div className="case__body">
        <div className="case__meta">
          <span className="case__index">{String(index + 1).padStart(2, '0')}</span>
          <span className={`status status--${project.status.replace(' ', '-')}`}>{statusLabel[project.status]}</span>
          <span className="t-label">{project.year}</span>
        </div>

        <h2 className="t-poster case__title">{project.title}</h2>
        <p className="t-credit case__role">{project.kind}</p>
        <p className="case__desc">{project.description}</p>

        {project.highlights.length > 0 && (
          <ul className="case__points">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        {project.tech.length > 0 && (
          <ul className="case__stack">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}

        {project.url && (
          <a href={project.url} target="_blank" rel="noreferrer noopener" className="case__cta">
            Ver projeto <ArrowIcon />
          </a>
        )}
      </div>

      <div>
        <ProjectPreview title={project.title} url={project.url} image={project.preview} />
        <p className="t-label viewer__caption">fig. {String(index + 1).padStart(2, '0')} — passe o mouse para revelar</p>
      </div>
    </li>
  )
}

export default function Projects() {
  return (
    <section className="page page--wide">
      <p className="t-label page-head__kicker">/ selected work</p>
      <h1 className="t-poster page-head__title">Projects</h1>
      {projects.length === 0 ? (
        <EmptyProjects />
      ) : (
        <>
          <p className="page-head__lead">
            Aplicações web desenvolvidas de ponta a ponta, da interface ao banco de dados. Cada projeto abaixo está
            no ar e pode ser visitado.
          </p>

          <ol className="case-list">
            {projects.map((p, i) => (
              <Case key={p.title} project={p} index={i} />
            ))}
          </ol>

          <p className="t-label" style={{ marginTop: 40, textAlign: 'center' }}>
            {projects.length} {projects.length === 1 ? 'projeto catalogado' : 'projetos catalogados'}
          </p>
        </>
      )}
    </section>
  )
}
