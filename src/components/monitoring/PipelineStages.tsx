"use client";

import { PipelineSnapshot } from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import { useChartColors } from "./chart-theme";
import { formatarDuracao, formatarNumero } from "./format";
import { montarEtapas } from "./stages";

// Onde o tempo é gasto dentro do scraping. Barras proporcionais em HTML em vez
// de um gráfico: são quatro linhas de magnitude com rótulo e valor ao lado —
// um gráfico aqui só acrescentaria eixos e legenda para dizer o mesmo.
//
// "Total no scraping" fica fora das barras comparativas e vira referência: ele
// contém as demais etapas, então desenhá-lo lado a lado sugeriria uma soma
// que não existe.
export function PipelineStages({ dados }: { dados: PipelineSnapshot }) {
  const cores = useChartColors();

  const total = dados.estagios.find((item) => item.estagio === "total");
  const etapas = montarEtapas(dados.estagios);
  const maior = Math.max(...etapas.map((item) => item.mediaMs ?? 0), 1);
  const houveColeta = (total?.amostras ?? 0) > 0;

  return (
    <Card className="p-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground">
          Onde o tempo é gasto
        </h2>
        <span className="text-xs text-muted-foreground">
          média por etapa do scraping
        </span>
      </div>

      {houveColeta ? (
        <>
          <ul className="space-y-3">
            {etapas.map((etapa) => {
              const largura = etapa.mediaMs
                ? Math.max((etapa.mediaMs / maior) * 100, 2)
                : 0;

              return (
                <li key={etapa.chave}>
                  <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-foreground">{etapa.rotulo}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {formatarDuracao(etapa.mediaMs)}
                      {etapa.amostras > 0
                        ? ` · ${formatarNumero(etapa.amostras)}x`
                        : ""}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${largura}%`,
                        backgroundColor: cores.destaque,
                      }}
                    />
                  </div>
                  {/* Uma etapa sem amostra numa janela COM coletas não é falha
                      de medição: é uma etapa que aquele tipo de coleta não
                      executa. Dizer isso evita ler o vazio como problema. */}
                  {etapa.amostras === 0 ? (
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      não ocorreu nesta janela
                      {etapa.detalhe ? ` — ${etapa.detalhe}` : ""}
                    </div>
                  ) : etapa.detalhe ? (
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {etapa.detalhe}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
            Total dentro do scraping:{" "}
            <span className="font-semibold tabular-nums text-foreground">
              {formatarDuracao(total?.mediaMs)}
            </span>
            {total && total.amostras > 0
              ? ` (${formatarNumero(total.amostras)} coletas)`
              : null}
          </div>
        </>
      ) : (
        <div className="flex h-40 items-center justify-center text-center text-sm text-muted-foreground">
          Nenhuma coleta instrumentada nesta janela.
        </div>
      )}
    </Card>
  );
}
