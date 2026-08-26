import { EstagioResumoPipeline } from "@/app/interfaces/monitoring";

export interface EtapaExibida {
  chave: string;
  rotulo: string;
  mediaMs: number | null;
  amostras: number;
  // Nota curta abaixo da barra, quando a etapa precisa de contexto para não
  // ser lida errado.
  detalhe?: string;
}

// O worker do scraping mede o download de documentos em um de dois campos,
// nunca nos dois: `documentosPublicos` quando a coleta roda sem login, e
// `documentosRestritos` quando roda com login — nesse caso o
// ProcessDocumentsFindService baixa públicos e restritos na mesma passada, e
// todo o tempo cai no segundo campo.
//
// Exibir os dois lado a lado deixaria um sempre zerado e sugeriria que
// nenhum documento público foi baixado, quando na verdade eles entraram no
// outro número. A tela mostra uma etapa só — "Documentos" — porque a
// pergunta que ela responde é quanto tempo a coleta passa baixando arquivo;
// por qual rota do worker isso aconteceu é detalhe de implementação e vive
// no código, não na tela.
export function montarEtapas(
  estagios: EstagioResumoPipeline[],
): EtapaExibida[] {
  const por = (chave: string) =>
    estagios.find((item) => item.estagio === chave);

  const publicos = por("documentosPublicos");
  const restritos = por("documentosRestritos");

  // Recompõe as somas a partir de média × amostras para chegar à média
  // ponderada dos dois caminhos — a média das médias daria peso igual a uma
  // rota com 3 coletas e a outra com 300.
  const somaPublicos = (publicos?.mediaMs ?? 0) * (publicos?.amostras ?? 0);
  const somaRestritos = (restritos?.mediaMs ?? 0) * (restritos?.amostras ?? 0);
  const amostrasDocumentos =
    (publicos?.amostras ?? 0) + (restritos?.amostras ?? 0);
  const mediaDocumentos =
    amostrasDocumentos > 0
      ? Math.round((somaPublicos + somaRestritos) / amostrasDocumentos)
      : null;

  return [
    {
      chave: "fila",
      rotulo: "Espera na fila",
      mediaMs: por("fila")?.mediaMs ?? null,
      amostras: por("fila")?.amostras ?? 0,
    },
    {
      chave: "login",
      rotulo: "Login no PJe",
      mediaMs: por("login")?.mediaMs ?? null,
      amostras: por("login")?.amostras ?? 0,
      detalhe: "só em coletas que exigem documentos",
    },
    {
      chave: "movimentacoes",
      rotulo: "Movimentações",
      mediaMs: por("movimentacoes")?.mediaMs ?? null,
      amostras: por("movimentacoes")?.amostras ?? 0,
    },
    {
      chave: "documentos",
      rotulo: "Documentos",
      mediaMs: mediaDocumentos,
      amostras: amostrasDocumentos,
    },
  ];
}
