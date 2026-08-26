"use client";

import {
  ExecucaoRecentePipeline,
  PipelineSnapshot,
} from "@/app/interfaces/monitoring";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { formatarDuracao, formatarHorario, rotularMotivo } from "./format";

function variantePorStatus(
  status: string,
): "success" | "destructive" | "secondary" {
  if (status === "SUCESSO") return "success";
  if (status === "ERRO") return "destructive";
  return "secondary";
}

function rotuloStatus(status: string): string {
  if (status === "SUCESSO") return "Sucesso";
  if (status === "ERRO") return "Erro";
  if (status === "NAO_ENCONTRADO") return "Não encontrado";
  return status;
}

function Linha({ item }: { item: ExecucaoRecentePipeline }) {
  return (
    <tr className="border-b border-border/50">
      <td className="py-2 pr-2 text-xs tabular-nums text-muted-foreground">
        {formatarHorario(item.em)}
      </td>
      <td className="py-2 pr-2">
        <Link
          href={`/processes/${item.numeroCnj}`}
          className="font-mono text-xs text-foreground underline-offset-2 hover:underline"
        >
          {item.numeroCnj}
        </Link>
      </td>
      <td className="py-2 pr-2 text-xs text-muted-foreground">
        {item.trt ?? "—"}
      </td>
      <td className="py-2 pr-2">
        {/* Estado nunca só pela cor: a badge carrega o rótulo escrito. */}
        <Badge variant={variantePorStatus(item.status)}>
          {rotuloStatus(item.status)}
        </Badge>
      </td>
      <td className="py-2 pr-2 text-xs text-muted-foreground">
        {item.motivoErro ? rotularMotivo(item.motivoErro) : "—"}
      </td>
      <td className="py-2 pr-2 text-right text-xs tabular-nums text-muted-foreground">
        {formatarDuracao(item.filaMs)}
      </td>
      <td className="py-2 pr-2 text-right text-xs tabular-nums text-muted-foreground">
        {formatarDuracao(item.scrapingMs)}
      </td>
      <td className="py-2 text-right text-xs tabular-nums text-foreground">
        {formatarDuracao(item.latenciaMs)}
      </td>
    </tr>
  );
}

// Também é a "table view" dos gráficos acima: todo número que o hover mostra
// existe aqui em texto, para quem não pode ou não quer usar o hover.
export function PipelineRecent({ dados }: { dados: PipelineSnapshot }) {
  const recentes = dados.recentes;

  return (
    <Card className="p-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground">
          Últimas coletas
        </h2>
        <span className="text-xs text-muted-foreground">
          as {recentes.length} mais recentes
        </span>
      </div>

      {recentes.length > 0 ? (
        <div className="max-h-96 overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-card">
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="py-2 pr-2 font-medium">Quando</th>
                <th className="py-2 pr-2 font-medium">Processo</th>
                <th className="py-2 pr-2 font-medium">TRT</th>
                <th className="py-2 pr-2 font-medium">Desfecho</th>
                <th className="py-2 pr-2 font-medium">Motivo</th>
                <th className="py-2 pr-2 text-right font-medium">Fila</th>
                <th className="py-2 pr-2 text-right font-medium">Scraping</th>
                <th className="py-2 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {recentes.map((item, indice) => (
                <Linha
                  key={`${item.numeroCnj}-${item.em}-${indice}`}
                  item={item}
                />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
          Nenhuma coleta registrada ainda.
        </div>
      )}
    </Card>
  );
}
