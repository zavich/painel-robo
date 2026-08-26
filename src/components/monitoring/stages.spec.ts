import { montarEtapas } from "./stages";
import { EstagioResumoPipeline } from "@/app/interfaces/monitoring";

const estagio = (
  nome: string,
  mediaMs: number | null,
  amostras: number,
): EstagioResumoPipeline =>
  ({ estagio: nome, mediaMs, amostras }) as EstagioResumoPipeline;

describe("montarEtapas", () => {
  it("junta os dois caminhos de download numa etapa só", () => {
    // Coleta com login: o tempo inteiro (públicos + restritos) veio em
    // documentosRestritos, e documentosPublicos ficou sem amostra.
    const etapas = montarEtapas([
      estagio("documentosPublicos", null, 0),
      estagio("documentosRestritos", 30_000, 4),
    ]);

    const documentos = etapas.find((e) => e.chave === "documentos");
    expect(documentos?.mediaMs).toBe(30_000);
    expect(documentos?.amostras).toBe(4);
    // Nunca aparecem como duas etapas separadas na tela.
    expect(etapas.map((e) => e.chave)).toEqual([
      "fila",
      "login",
      "movimentacoes",
      "documentos",
    ]);
  });

  it("pondera pela quantidade de coletas ao combinar os dois caminhos", () => {
    // 1 coleta sem login a 10s e 9 com login a 100s: a média das médias daria
    // 55s, que não descreve nenhuma das duas populações.
    const etapas = montarEtapas([
      estagio("documentosPublicos", 10_000, 1),
      estagio("documentosRestritos", 100_000, 9),
    ]);

    const documentos = etapas.find((e) => e.chave === "documentos");
    expect(documentos?.mediaMs).toBe(91_000);
    expect(documentos?.amostras).toBe(10);
  });

  it("não expõe o caminho do worker na etapa de documentos", () => {
    const etapas = montarEtapas([
      estagio("documentosPublicos", 10_000, 2),
      estagio("documentosRestritos", 60_000, 2),
    ]);

    const documentos = etapas.find((e) => e.chave === "documentos");
    expect(documentos?.rotulo).toBe("Documentos");
    expect(documentos?.detalhe).toBeUndefined();
  });

  it("devolve etapa sem amostra quando nada foi medido", () => {
    const etapas = montarEtapas([]);

    const documentos = etapas.find((e) => e.chave === "documentos");
    expect(documentos?.mediaMs).toBeNull();
    expect(documentos?.amostras).toBe(0);
  });
});
