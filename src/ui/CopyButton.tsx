import { useState, type ReactNode } from 'react';

async function read(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response.text();
}

/**
 * Safari only lets the press itself start a copy, so the clipboard is given the
 * text as a promise. Browsers that cannot take one get the text when it is here.
 */
async function copy(url: string) {
  if (typeof ClipboardItem === 'undefined') {
    await navigator.clipboard.writeText(await read(url));
    return;
  }
  const blob = read(url).then((text) => new Blob([text], { type: 'text/plain' }));
  await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
}

/** Copies one of the generated text files, or links to it when that fails. */
export function CopyButton({ file, className = '', children }: {
  file: string;
  className?: string;
  children: ReactNode;
}) {
  const [result, setResult] = useState<'copied' | 'failed'>();
  const url = `./${file}`;

  const press = () => {
    // Emptied first, so that a second copy is announced as well.
    setResult(undefined);
    copy(url).then(() => setResult('copied'), () => setResult('failed'));
  };

  return (
    <div className="copy">
      <button className={`button ${className}`} type="button" onClick={press}>{children}</button>
      <noscript><a className={`button ${className}`} href={url}>Open {file}</a></noscript>
      <span className="copy__status" role="status">
        {result === 'copied' && `Copied ${file}`}
        {result === 'failed' && <>Copy failed. <a href={url}>Open {file}</a></>}
      </span>
    </div>
  );
}
