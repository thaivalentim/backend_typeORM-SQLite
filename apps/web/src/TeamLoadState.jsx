export function TeamLoadState({ result, onRetry }) {
  if (!result) return <p role="status">Carregando sua equipe…</p>;
  if (!result.error) return null;

  return (
    <div>
      <p role="alert">Não foi possível carregar sua equipe. {result.error}</p>
      <button className="text-button" type="button" onClick={onRetry}>Tentar novamente</button>
    </div>
  );
}
