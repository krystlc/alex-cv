import { Fragment } from 'react';
import { sceneStyle } from '../backdrop/scenes';
import { Passer, Water } from '../backdrop/Sprites';
import { systems, type System } from '../content/cv';

function Manifest({ system, index }: { system: System; index: number }) {
  const { system: name, company, stack, role, outcome } = system;
  const id = `system-${index + 1}`;

  return (
    <article className="manifest" aria-labelledby={id}>
      <div className="manifest__cells">
        <div>
          <h3 id={id}>{name}</h3>
          {company && <p className="manifest__company">{company}</p>}
        </div>
        <dl>
          <div>
            <dt className="tech">Stack / Contract</dt>
            <dd className="tech">
              {stack.map((name, i) => <Fragment key={name}><span>{name}{i < stack.length - 1 && ' ·'}</span> </Fragment>)}
            </dd>
          </div>
          <div>
            <dt className="tech">Role / Outcome</dt>
            <dd>
              {role && <strong>{role}</strong>}
              {outcome}
            </dd>
          </div>
        </dl>
      </div>
      {/* A native disclosure, so it opens by keyboard and without JavaScript. */}
      <details>
        <summary className="tech">
          Inspect Spec<span className="sr-only">: {name}</span> <span className="manifest__arrow" aria-hidden="true">→</span>
        </summary>
        <pre><code>{JSON.stringify(system, null, 2)}</code></pre>
      </details>
    </article>
  );
}

export function Systems() {
  return (
    <section id="systems" className="chapter" aria-labelledby="systems-title" style={sceneStyle('systems')}>
      <Water scene="systems" />
      <Passer scene="systems" />
      <h2 id="systems-title">{systems.title}</h2>
      <div className="manifests">
        {/* Column heads for the eye; each row carries its own labels for everyone else. */}
        <div className="manifest__cells manifests__head tech" aria-hidden="true">
          <span>System Name</span>
          <div>
            <span>Stack / Contract</span>
            <span>Role / Outcome</span>
          </div>
        </div>
        {systems.items.map((system, index) => <Manifest key={system.system} system={system} index={index} />)}
      </div>
    </section>
  );
}
