"use client";

import { PipelineSnapshot } from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useChartColors } from "./chart-theme";
import { formatarDuracao, rotuloBucket } from "./format";
import { PipelineTooltip } from "./PipelineTooltip";

// Gráfico separado do de volume de propósito: latência e contagem têm escalas
// diferentes, e sobrepor as duas num só gráfico exigiria um segundo eixo Y —
// a leitura fica ambígua e a comparação visual entre as séries, falsa.
export function PipelineLatencyChart({ dados }: { dados: PipelineSnapshot }) {
  const cores = useChartColors();
  const janela = dados.janela.horas;

  const series = dados.serie.map((ponto) => ({
    rotulo: rotuloBucket(ponto.bucket, janela),
    latenciaMediaMs: ponto.latenciaMediaMs,
  }));

  const temAmostra = series.some((ponto) => ponto.latenciaMediaMs != null);

  return (
    <Card className="p-4">
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground">
          Tempo até o retorno
        </h2>
        <span className="text-xs text-muted-foreground">
          do disparo ao webhook, média por hora
        </span>
      </div>

      {temAmostra ? (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={series}
              margin={{ top: 8, right: 12, bottom: 0, left: -8 }}
            >
              <CartesianGrid
                stroke={cores.grade}
                strokeWidth={1}
                vertical={false}
              />
              <XAxis
                dataKey="rotulo"
                tick={{ fill: cores.eixo, fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: cores.grade }}
                minTickGap={16}
              />
              <YAxis
                tick={{ fill: cores.eixo, fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={56}
                tickFormatter={(valor: number) => formatarDuracao(valor)}
              />
              <Tooltip
                cursor={{ stroke: cores.eixo, strokeWidth: 1 }}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  const valor = payload[0]?.value as number | null;
                  if (valor == null) return null;

                  return (
                    <PipelineTooltip
                      titulo={String(label)}
                      linhas={[
                        {
                          chave: "latencia",
                          cor: cores.destaque,
                          rotulo: "tempo médio",
                          valor: formatarDuracao(valor),
                        },
                      ]}
                    />
                  );
                }}
              />
              {/* Série única: sem legenda — o título já diz o que está plotado.
                  `connectNulls` desligado para que uma hora sem coleta apareça
                  como buraco em vez de virar uma reta inventada entre dois
                  pontos distantes. */}
              <Line
                type="monotone"
                dataKey="latenciaMediaMs"
                stroke={cores.destaque}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                dot={false}
                connectNulls={false}
                activeDot={{
                  r: 4,
                  fill: cores.destaque,
                  stroke: cores.superficie,
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
          Sem coletas concluídas nesta janela para medir tempo.
        </div>
      )}
    </Card>
  );
}
