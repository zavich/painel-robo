"use client";

import { PipelineSnapshot } from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import { formatarDuracao, formatarNumero, formatarPercentual } from "./format";

// Visão por tribunal: cada TRT é uma fila separada no scraping-robo-api, com
// captcha e disponibilidade próprios — quando algo degrada, costuma degradar
// num TRT específico, não no sistema todo.
export function PipelineTrtTable({ dados }: { dados: PipelineSnapshot }) {
  const linhas = dados.porTrt;

  return (
    <Card className="p-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground">Por tribunal</h2>
        <span className="text-xs text-muted-foreground">
          {formatarNumero(linhas.length)} com atividade
        </span>
      </div>

      {linhas.length > 0 ? (
        <div className="max-h-72 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-card">
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="py-2 pr-2 font-medium">TRT</th>
                <th className="py-2 pr-2 text-right font-medium">Disparos</th>
                <th className="py-2 pr-2 text-right font-medium">Retornos</th>
                <th className="py-2 pr-2 text-right font-medium">Erros</th>
                <th className="py-2 text-right font-medium">Tempo médio</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((linha) => (
                <tr key={linha.trt} className="border-b border-border/50">
                  <td className="py-2 pr-2 font-medium text-foreground">
                    {linha.trt}
                  </td>
                  <td className="py-2 pr-2 text-right tabular-nums text-muted-foreground">
                    {formatarNumero(linha.disparos)}
                  </td>
                  <td className="py-2 pr-2 text-right tabular-nums text-muted-foreground">
                    {formatarNumero(linha.retornos)}
                  </td>
                  <td
                    className={`py-2 pr-2 text-right tabular-nums ${
                      linha.erros > 0
                        ? "font-medium text-[#d03b3b]"
                        : "text-muted-foreground"
                    }`}
                  >
                    {formatarNumero(linha.erros)}
                    {linha.taxaErro != null && linha.erros > 0
                      ? ` (${formatarPercentual(linha.taxaErro)})`
                      : ""}
                  </td>
                  <td className="py-2 text-right tabular-nums text-muted-foreground">
                    {formatarDuracao(linha.latenciaMediaMs)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
          Nenhuma coleta nesta janela.
        </div>
      )}
    </Card>
  );
}
