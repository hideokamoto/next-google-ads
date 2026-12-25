import type { ScriptProps } from 'next/script';

/** Shows what `next/script` would load, without loading it. */
export default function Script({
  id,
  src,
  strategy,
  dangerouslySetInnerHTML,
}: ScriptProps) {
  const inline = String(dangerouslySetInnerHTML?.__html ?? '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .join('\n');

  return (
    <code className="next-script" data-script-id={id}>
      {`next/script · ${id} · ${strategy}\n${src ?? inline}`}
    </code>
  );
}
