export function Brand({ href = '#inicio', onClick }) {
  return (
    <a className="brand" href={href} onClick={onClick} aria-label="Esquadrão, voltar ao início">
      <span className="brand__mark" aria-hidden="true" />
      Esquadrão<span className="brand__period" aria-hidden="true">.</span>
    </a>
  );
}
