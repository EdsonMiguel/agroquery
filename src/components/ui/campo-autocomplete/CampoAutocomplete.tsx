import { useId } from "react";

interface CampoAutocompleteProps {
  defaultValue?: string;
  label: string;
  name: string;
  opcoes: string[];
  placeholder?: string;
}

export function CampoAutocomplete({
  defaultValue,
  label,
  name,
  opcoes,
  placeholder,
}: CampoAutocompleteProps) {
  const listaId = useId();

  return (
    <label className="campo-formulario">
      <span>{label}</span>
      <input
        autoComplete="off"
        defaultValue={defaultValue}
        list={listaId}
        name={name}
        placeholder={placeholder}
        type="search"
      />
      <datalist id={listaId}>
        {opcoes.map((opcao) => (
          <option key={opcao} value={opcao} />
        ))}
      </datalist>
    </label>
  );
}
