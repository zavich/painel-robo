import { useQuery } from "@tanstack/react-query";
import api from "../..";
import { PipelineRange, PipelineSnapshot } from "@/app/interfaces/monitoring";

export const getPipelineMetrics = (range: PipelineRange) =>
  api
    .get<PipelineSnapshot>("/monitoring/pipeline", { params: { range } })
    .then((res) => res.data);

// A tela é de acompanhamento ao vivo: revalida sozinha e também ao voltar o
// foco para a aba, que é exatamente quando alguém volta para conferir se algo
// destravou. O intervalo acompanha a janela — olhar de 30 em 30 segundos uma
// série de 7 dias não muda nada na tela e só gera requisição.
const INTERVALO_POR_JANELA: Record<PipelineRange, number> = {
  "1h": 15_000,
  "6h": 30_000,
  "24h": 60_000,
  "7d": 300_000,
};

export function usePipelineMetrics(range: PipelineRange) {
  return useQuery<PipelineSnapshot, Error>({
    queryKey: ["pipeline-metrics", range],
    queryFn: () => getPipelineMetrics(range),
    refetchInterval: INTERVALO_POR_JANELA[range],
    refetchOnWindowFocus: true,
    staleTime: 0,
    retry: false,
  });
}
