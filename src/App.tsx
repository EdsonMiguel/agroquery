import { useCulturas } from "./service/cultura";

export default function App() {
  const {
    data: culturas = [],
    error,
    isError,
    isFetching,
    isPending,
    refetch,
  } = useCulturas();

  if (isPending) {
    return <p>Carregando culturas...</p>;
  }

  if (isError) {
    return <p>Erro ao carregar culturas: {error.message}</p>;
  }

  return (
    <div>
      <button
        disabled={isFetching}
        onClick={() => void refetch()}
        type="button"
      >
        {isFetching ? "Atualizando..." : "Atualizar culturas"}
      </button>

      <ul>
        {culturas.map((cultura) => (
          <li key={cultura.nome}>{cultura.nome}</li>
        ))}
      </ul>
    </div>
  );
}
