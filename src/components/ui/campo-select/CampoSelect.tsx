interface OpcaoSelect {
  rotulo: string;
  valor: string;
}

interface CampoSelectProps {
  defaultValue?: string;
  label: string;
  name: string;
  opcoes: OpcaoSelect[];
}

export function CampoSelect({
  defaultValue,
  label,
  name,
  opcoes,
}: CampoSelectProps) {
  return (
    <label className="campo-formulario">
      <span>{label}</span>
      <select defaultValue={defaultValue} name={name}>
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </select>
    </label>
  );
}
