export default function ProjectScope({ project }) {
  return (
    <div className="project-scope">
      <p>{project.context}</p>
      <dl>
        <dt>What Xach Media does</dt>
        <dd>{project.role}</dd>
        <dt>What {project.client} handles</dt>
        <dd>{project.boundary}</dd>
      </dl>
    </div>
  );
}
