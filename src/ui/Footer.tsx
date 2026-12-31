import { sceneStyle } from '../backdrop/scenes';
import { Water } from '../backdrop/Sprites';
import { contact } from '../content/cv';
import { CopyButton } from './CopyButton';

const shown = (url: string) => url.replace(/^https:\/\/(www\.)?/, '');

export function Footer() {
  const { title, intro, email, github, commits, linkedin } = contact;

  return (
    <footer id="contact" className="footer" aria-labelledby="contact-title" style={sceneStyle('contact')}>
      <Water scene="contact" />
      <p className="chapter__depth tech tech--depth">-100m / OCEAN FLOOR</p>
      <h2 id="contact-title">{title}</h2>
      <p>{intro}</p>
      <CopyButton file="resume.md">Copy Resume (Markdown)</CopyButton>
      <dl className="footer__links">
        <div>
          <dt className="tech">Email</dt>
          <dd><a href={`mailto:${email}`}>{email}</a></dd>
        </div>
        <div>
          <dt className="tech">GitHub</dt>
          <dd>
            <a href={github} target="_blank" rel="noopener noreferrer">{shown(github)}</a>
            <a className="footer__commits tech" href={commits} target="_blank" rel="noopener noreferrer">
              View commit history <span aria-hidden="true">→</span>
            </a>
          </dd>
        </div>
        <div>
          <dt className="tech">LinkedIn</dt>
          <dd><a href={linkedin} target="_blank" rel="noopener noreferrer">{shown(linkedin)}</a></dd>
        </div>
      </dl>
    </footer>
  );
}
