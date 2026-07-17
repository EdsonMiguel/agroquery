import { useEffect, useState } from "react";

import {
  buscarProdutosFormulados,
  type ProdutoFormulado,
} from "./service/produto-formulado";

export default function App() {
  const [culturas, setCulturas] = useState<ProdutoFormulado[]>([]);

  useEffect(() => {
    let estaMontado = true;

    buscarProdutosFormulados().then((dados) => {
      if (estaMontado) {
        setCulturas(dados);
      }
    });

    return () => {
      estaMontado = false;
    };
  }, []);

  return (
    <div>
      <ul>
        {culturas.map((cultura) => (
          <li key={cultura.numero_registro}>{cultura.numero_registro}</li>
        ))}
      </ul>
    </div>
  );
}
