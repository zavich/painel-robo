"use client";

import { PipelineSnapshot } from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useChartColors } from "./chart-theme";
import { formatarNumero, rotuloBucket } from "./format";
import { PipelineTooltip } from "./PipelineTooltip";

interface PayloadItem {
  dataKey?: string | number;
  value?: number;
  payload?: { bucket?: string; disparos?: number };
}

export function PipelineVolumeChart({ dados }: { dados: PipelineSnapshot }) {
  const cores = useChartColors();
  const janela = dados.janela.horas;

  const series = dados.serie.map((ponto) => ({
    ...ponto,
    rotulo: rotuloBucket(ponto.bucket, janela),
  }));

  const houveMovimento = series.some(
    (ponto) => ponto.retornos > 0 || ponto.disparos > 0,
  );

  // O vão de 2px entre segmentos empilhados é desenhado com um traço na cor
  // da superfície. Numa janela de 7 dias são 168 colunas de poucos pixels
  // cada, e aí o vão consome a própria barra em vez de separá-la — abaixo
  // desse limiar ele separa, acima ele apaga. Com muitas colunas o
  // espaçamento entre categorias já dá a separação necessária.
  const vaoEntreSegmentos = series.length <= 48 ? 2 : 0;

  return (
    <Card className="p-4">
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground">
          Coletas por hora
        </h2>
        <span className="text-xs text-muted-foreground">
          por desfecho do webhook
        </span>
      </div>

      {houveMovimento ? (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={series}
              margin={{ top: 8, right: 8, bottom: 0, left: -16 }}
              barCategoryGap="20%"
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
                width={44}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: cores.grade, fillOpacity: 0.3 }}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;

                  const itens = payload as PayloadItem[];
                  const disparos = itens[0]?.payload?.disparos ?? 0;
                  const rotulos: Record<string, string> = {
                    sucesso: "sucesso",
                    naoEncontrado: "não encontrado",
                    erro: "erro",
                  };
                  const coresPorChave: Record<string, string> = {
                    sucesso: cores.sucesso,
                    naoEncontrado: cores.naoEncontrado,
                    erro: cores.erro,
                  };

                  return (
                    <PipelineTooltip
                      titulo={String(label)}
                      linhas={itens
                        .filter((item) => (item.value ?? 0) > 0)
                        .map((item) => {
                          const chave = String(item.dataKey);
                          return {
                            chave,
                            cor: coresPorChave[chave] ?? cores.eixo,
                            rotulo: rotulos[chave] ?? chave,
                            valor: formatarNumero(item.value ?? 0),
                          };
                        })}
                      rodape={`${formatarNumero(disparos)} disparo(s) nesta hora`}
                    />
                  );
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                height={28}
                iconType="rect"
                iconSize={10}
                formatter={(value) => (
                  <span className="text-xs text-muted-foreground">{value}</span>
                )}
              />
              {/* stroke na cor da superfície = o vão de 2px que separa os
                  segmentos empilhados; o topo do último segmento recebe o
                  canto arredondado e a base fica quadrada na linha zero. */}
              <Bar
                dataKey="sucesso"
                name="Sucesso"
                stackId="desfecho"
                fill={cores.sucesso}
                stroke={cores.superficie}
                strokeWidth={vaoEntreSegmentos}
                maxBarSize={24}
              />
              <Bar
                dataKey="naoEncontrado"
                name="Não encontrado"
                stackId="desfecho"
                fill={cores.naoEncontrado}
                stroke={cores.superficie}
                strokeWidth={vaoEntreSegmentos}
                maxBarSize={24}
              />
              <Bar
                dataKey="erro"
                name="Erro"
                stackId="desfecho"
                fill={cores.erro}
                stroke={cores.superficie}
                strokeWidth={vaoEntreSegmentos}
                maxBarSize={24}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
          Nenhuma coleta nesta janela.
        </div>
      )}
    </Card>
  );
}
