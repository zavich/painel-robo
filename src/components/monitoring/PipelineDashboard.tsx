"use client";

import { usePipelineMetrics } from "@/app/api/hooks/monitoring/usePipelineMetrics";
import { PipelineRange } from "@/app/interfaces/monitoring";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertCircle, RefreshCw } from "lucide-react";
import { useState } from "react";
import { PipelineErrors } from "./PipelineErrors";
import { PipelineKpis } from "./PipelineKpis";
import { PipelineLatencyChart } from "./PipelineLatencyChart";
import { PipelineRecent } from "./PipelineRecent";
import { PipelineStages } from "./PipelineStages";
import { PipelineStuck } from "./PipelineStuck";
import { PipelineTrtTable } from "./PipelineTrtTable";
import { PipelineVolumeChart } from "./PipelineVolumeChart";

const JANELAS: { valor: PipelineRange; rotulo: string }[] = [
  { valor: "1h", rotulo: "1 hora" },
  { valor: "6h", rotulo: "6 horas" },
  { valor: "24h", rotulo: "24 horas" },
  { valor: "7d", rotulo: "7 dias" },
];

export function PipelineDashboard() {
  const [range, setRange] = useState<PipelineRange>("24h");
  const { data, isLoading, isFetching, error, refetch } =
    usePipelineMetrics(range);

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-foreground">
            Monitoramento do robô
          </h1>
          <p className="text-sm text-muted-foreground">
            Ciclo completo de coleta: do disparo no painel até o retorno do
            scraping.
          </p>
        </div>

        {/* Filtros numa linha só, acima dos gráficos. */}
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border p-0.5">
            {JANELAS.map((janela) => (
              <button
                key={janela.valor}
                type="button"
                onClick={() => setRange(janela.valor)}
                aria-pressed={range === janela.valor}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  range === janela.valor
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {janela.rotulo}
              </button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="h-9"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
            />
            <span className="sr-only">Atualizar</span>
          </Button>
        </div>
      </header>

      {error ? (
        <Card className="flex flex-col items-center justify-center gap-3 p-8">
          <AlertCircle className="h-8 w-8 text-[#d03b3b]" />
          <p className="text-sm font-medium text-foreground">
            Não foi possível carregar as métricas
          </p>
          <p className="max-w-md text-center text-xs text-muted-foreground">
            {error.message}
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Tentar de novo
          </Button>
        </Card>
      ) : null}

      {isLoading && !data ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, indice) => (
              <Card key={indice} className="h-[104px] animate-pulse bg-muted" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card className="h-72 animate-pulse bg-muted" />
            <Card className="h-72 animate-pulse bg-muted" />
          </div>
        </div>
      ) : null}

      {data ? (
        <>
          <PipelineKpis dados={data} />
          <PipelineStuck dados={data} />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <PipelineVolumeChart dados={data} />
            <PipelineLatencyChart dados={data} />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <PipelineStages dados={data} />
            <PipelineErrors dados={data} />
            <PipelineTrtTable dados={data} />
          </div>

          <PipelineRecent dados={data} />
        </>
      ) : null}
    </div>
  );
}
