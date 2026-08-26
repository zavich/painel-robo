"use client";

import { PipelineSnapshot } from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  Send,
  Timer,
} from "lucide-react";
import { ReactNode } from "react";
import { formatarDuracao, formatarNumero, formatarPercentual } from "./format";

interface KpiProps {
  titulo: string;
  valor: string;
  detalhe: string;
  icone: ReactNode;
  // Realce reservado para o que exige ação: nada aceso quando está tudo bem.
  alerta?: boolean;
}

function Kpi({ titulo, valor, detalhe, icone, alerta }: KpiProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {titulo}
        </span>
        <span className={alerta ? "text-[#d03b3b]" : "text-muted-foreground"}>
          {icone}
        </span>
      </div>
      <div
        className={`mt-2 text-2xl font-semibold tabular-nums ${
          alerta ? "text-[#d03b3b]" : "text-foreground"
        }`}
      >
        {valor}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{detalhe}</div>
    </Card>
  );
}

export function PipelineKpis({ dados }: { dados: PipelineSnapshot }) {
  const { totais, latencia } = dados;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      <Kpi
        titulo="Taxa de sucesso"
        valor={formatarPercentual(totais.taxaSucesso)}
        detalhe={`${formatarNumero(totais.sucesso)} de ${formatarNumero(
          totais.retornos,
        )} retornos`}
        icone={<CheckCircle2 className="h-4 w-4" />}
      />
      <Kpi
        titulo="Disparos"
        valor={formatarNumero(totais.disparos)}
        detalhe={`${formatarNumero(totais.retornos)} já retornaram`}
        icone={<Send className="h-4 w-4" />}
      />
      <Kpi
        titulo="Tempo típico"
        valor={formatarDuracao(latencia.p50Ms)}
        detalhe={`mediana de ${formatarNumero(latencia.amostras)} coletas`}
        icone={<Clock className="h-4 w-4" />}
      />
      <Kpi
        titulo="Cauda (p95)"
        valor={formatarDuracao(latencia.p95Ms)}
        detalhe="5% das coletas passam disso"
        icone={<Timer className="h-4 w-4" />}
      />
      <Kpi
        titulo="Em andamento"
        valor={formatarNumero(totais.emAndamento)}
        detalhe="disparos aguardando retorno"
        icone={<Loader2 className="h-4 w-4" />}
      />
      <Kpi
        titulo="Sem retorno"
        valor={formatarNumero(totais.travados)}
        detalhe="parados há mais de 30 min"
        icone={<AlertTriangle className="h-4 w-4" />}
        alerta={totais.travados > 0}
      />
    </div>
  );
}
