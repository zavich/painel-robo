"use client";

import { PipelineSnapshot } from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import { formatarNumero, formatarPercentual, rotularMotivo } from "./format";

// Motivos de erro emitidos pelo scraping-robo-api, do mais frequente para o
// menos. A cor aqui não distingue motivos (todos são erro) — a ordem e o
// número é que carregam a informação.
export function PipelineErrors({ dados }: { dados: PipelineSnapshot }) {
  const motivos = dados.errosPorMotivo;
  const maior = motivos[0]?.total ?? 1;

  return (
    <Card className="p-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground">
          Motivos de falha
        </h2>
        <span className="text-xs text-muted-foreground">
          {formatarNumero(dados.totais.erro)} erro(s) na janela
        </span>
      </div>

      {motivos.length > 0 ? (
        <ul className="space-y-3">
          {motivos.map((motivo) => (
            <li key={motivo.motivo}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
                <span className="text-foreground">
                  {rotularMotivo(motivo.motivo)}
                </span>
                <span className="tabular-nums text-muted-foreground">
                  {formatarNumero(motivo.total)} ·{" "}
                  {formatarPercentual(motivo.percentual)}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-[#d03b3b]"
                  style={{
                    width: `${Math.max((motivo.total / maior) * 100, 2)}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
          Nenhuma falha registrada nesta janela.
        </div>
      )}
    </Card>
  );
}
