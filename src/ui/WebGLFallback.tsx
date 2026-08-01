const githubUrl = 'https://github.com/krystlc/alex-cv';

export function WebGLFallback() {
  return (
    <div className="webgl-fallback">
      <p className="portfolio-eyebrow">A quieter version of the tide</p>
      <h1>This CV needs WebGL for its animated illustrations.</h1>
      <p>
        The written CV is still available below. You can also view the source
        and follow along on GitHub.
      </p>
      <a href={githubUrl} target="_blank" rel="noreferrer">
        View the project on GitHub <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
