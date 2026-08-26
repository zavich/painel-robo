// Espelha o retorno de GET /v1/monitoring/pipeline no robo-api
// (src/modules/monitoring/services/fetch-pipeline-metrics.service.ts).
// Campos numéricos são `null` — e não 0 — quando não houve amostra na
// janela: "sem dado" e "zero" significam coisas diferentes numa tela de
// monitoramento, e exibir 0ms de latência porque nada foi coletado esconderia
// justamente o fato de que nada foi coletado.

export type EstagioPipeline =
  | "fila"
  | "login"
  | "movimentacoes"
  | "documentosPublicos"
  | "documentosRestritos"
  | "total";

export interface PontoSeriePipeline {
  bucket: string;
  disparos: number;
  retornos: number;
  sucesso: number;
  naoEncontrado: number;
  erro: number;
  latenciaMediaMs: number | null;
}

export interface ResumoTrtPipeline {
  trt: string;
  disparos: number;
  retornos: number;
  erros: number;
  taxaErro: number | null;
  latenciaMediaMs: number | null;
}

export interface MotivoErroPipeline {
  motivo: string;
  total: number;
  percentual: number;
}

export interface EstagioResumoPipeline {
  estagio: EstagioPipeline;
  mediaMs: number | null;
  amostras: number;
}

export interface CnjTravadoPipeline {
  numeroCnj: string;
  esperandoHaMs: number;
  desde: string;
}

export interface ExecucaoRecentePipeline {
  numeroCnj: string;
  trt: string | null;
  status: string;
  motivoErro: string | null;
  latenciaMs: number | null;
  scrapingMs: number | null;
  filaMs: number | null;
  documents: boolean | null;
  em: string;
}

export interface PipelineSnapshot {
  janela: { horas: number; de: string; ate: string };
  totais: {
    disparos: number;
    retornos: number;
    sucesso: number;
    naoEncontrado: number;
    erro: number;
    taxaSucesso: number | null;
    emAndamento: number;
    travados: number;
  };
  latencia: {
    mediaMs: number | null;
    p50Ms: number | null;
    p95Ms: number | null;
    amostras: number;
  };
  estagios: EstagioResumoPipeline[];
  errosPorMotivo: MotivoErroPipeline[];
  porTrt: ResumoTrtPipeline[];
  serie: PontoSeriePipeline[];
  travadosAgora: CnjTravadoPipeline[];
  recentes: ExecucaoRecentePipeline[];
}

export type PipelineRange = "1h" | "6h" | "24h" | "7d";
