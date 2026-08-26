"use client";

import { ReactNode } from "react";

export interface LinhaTooltip {
  chave: string;
  cor: string;
  rotulo: string;
  valor: string;
}

interface PipelineTooltipProps {
  titulo: string;
  linhas: LinhaTooltip[];
  rodape?: ReactNode;
}

// Leitura do hover, compartilhada pelos gráficos. O valor lidera e o nome da
// série vem em segundo plano — aqui o leitor já sabe qual série procurou e
// quer o número, o inverso da hierarquia da legenda. A identidade da série é
// um traço curto na cor dela, nunca o texto colorido.
export function PipelineTooltip({
  titulo,
  linhas,
  rodape,
}: PipelineTooltipProps) {
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-md">
      <div className="mb-1.5 text-xs text-muted-foreground">{titulo}</div>
      <div className="space-y-1">
        {linhas.map((linha) => (
          <div key={linha.chave} className="flex items-center gap-2 text-sm">
            <span
              aria-hidden
              className="h-0.5 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: linha.cor }}
            />
            <span className="font-semibold tabular-nums text-foreground">
              {linha.valor}
            </span>
            <span className="text-xs text-muted-foreground">
              {linha.rotulo}
            </span>
          </div>
        ))}
      </div>
      {rodape ? (
        <div className="mt-1.5 border-t border-border pt-1.5 text-xs text-muted-foreground">
          {rodape}
        </div>
      ) : null}
    </div>
  );
}
