/** Renderiza "texto com *ênfase*" — trechos entre asteriscos viram <em> em itálico. */
export function RichText({ text, emClassName = 'text-vinho' }: { text: string; emClassName?: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i} className={`font-normal italic ${emClassName}`}>{part.slice(1, -1)}</em>
        ) : (
          part
        ),
      )}
    </>
  );
}
