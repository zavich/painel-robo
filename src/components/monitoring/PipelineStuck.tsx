"use client";

import { PipelineSnapshot } from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { formatarDuracao, formatarHorario } from "./format";

// Disparos que passaram do limite sem webhook. É a única parte da tela que
// pede ação imediata, então lista o CNJ — o dado acionável — em vez de só
// contar quantos são, e leva direto para o processo.
export function PipelineStuck({ dados }: { dados: PipelineSnapshot }) {
  const travados = dados.travadosAgora;

  if (travados.length === 0) return null;

  return (
    <Card className="border-[#d03b3b]/40 p-4">
      <div className="mb-3 flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-[#d03b3b]" />
        <h2 className="text-sm font-semibold text-foreground">
          Coletas sem retorno
        </h2>
        <span className="text-xs text-muted-foreground">
          disparadas há mais de 30 minutos
        </span>
      </div>

      <ul className="divide-y divide-border">
        {travados.map((item) => (
          <li
            key={item.numeroCnj}
            className="flex flex-wrap items-baseline justify-between gap-2 py-2"
          >
            <Link
              href={`/processes/${item.numeroCnj}`}
              className="font-mono text-sm text-foreground underline-offset-2 hover:underline"
            >
              {item.numeroCnj}
            </Link>
            <span className="text-xs tabular-nums text-muted-foreground">
              esperando há {formatarDuracao(item.esperandoHaMs)} · desde{" "}
              {formatarHorario(item.desde)}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
