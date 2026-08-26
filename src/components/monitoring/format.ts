// Formatações compartilhadas pelos blocos da tela de monitoramento.

// Duração legível a partir de milissegundos. A tela mistura escalas muito
// diferentes — espera em fila de 200ms e coleta com captcha de 12 minutos —
// então a unidade acompanha a magnitude em vez de ser fixa.
export function formatarDuracao(ms: number | null | undefined): string {
  if (ms == null || !Number.isFinite(ms)) return "—";
  if (ms < 1000) return `${Math.round(ms)}ms`;

  const segundos = ms / 1000;
  if (segundos < 60) return `${segundos.toFixed(segundos < 10 ? 1 : 0)}s`;

  const minutos = Math.floor(segundos / 60);
  const resto = Math.round(segundos % 60);
  if (minutos < 60) return resto > 0 ? `${minutos}m ${resto}s` : `${minutos}m`;

  const horas = Math.floor(minutos / 60);
  const minutosRestantes = minutos % 60;
  return minutosRestantes > 0 ? `${horas}h ${minutosRestantes}m` : `${horas}h`;
}

export function formatarPercentual(valor: number | null | undefined): string {
  if (valor == null || !Number.isFinite(valor)) return "—";
  return `${(valor * 100).toFixed(1)}%`;
}

export function formatarNumero(valor: number | null | undefined): string {
  if (valor == null || !Number.isFinite(valor)) return "—";
  return new Intl.NumberFormat("pt-BR").format(valor);
}

// Os buckets chegam como "YYYY-MM-DDTHH" em UTC (ver pipeline-metrics.util.ts
// no robo-api). Converte para o fuso do navegador antes de exibir — sem isso
// a série apareceria três horas deslocada para quem está no Brasil.
export function rotuloBucket(bucket: string, janelaHoras: number): string {
  const data = new Date(`${bucket}:00:00.000Z`);
  if (Number.isNaN(data.getTime())) return bucket;

  const hora = data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // Numa janela de dias, a hora sozinha é ambígua: repete 24 vezes.
  if (janelaHoras > 24) {
    const dia = data.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    });
    return `${dia} ${hora}`;
  }

  return hora;
}

export function formatarHorario(iso: string): string {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return "—";
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

// Rótulos dos estágios medidos pelo worker do scraping.
//
// Os dois campos de documento não são "público vs. restrito": são o mesmo
// download por caminhos diferentes do worker — `documentosPublicos` na coleta
// sem login, `documentosRestritos` na coleta com login (que baixa públicos e
// restritos juntos). Os nomes vêm do worker; os rótulos dizem o que de fato
// distingue os dois. Ver `stages.ts`, que junta ambos numa etapa só na tela.
export const ROTULO_ESTAGIO: Record<string, string> = {
  fila: "Espera na fila",
  login: "Login no PJe",
  movimentacoes: "Movimentações",
  documentosPublicos: "Download de documentos (sem login)",
  documentosRestritos: "Download de documentos (com login)",
  total: "Total no scraping",
};

// Motivos de erro emitidos pelo scraping-robo-api, traduzidos para o que
// significam na prática para quem está olhando a tela.
export const ROTULO_MOTIVO_ERRO: Record<string, string> = {
  PJE_FORA_DO_AR: "PJe fora do ar",
  PJE_ERRO: "Erro retornado pelo PJe",
  LOGIN_UNAVAILABLE: "Contas de login indisponíveis",
  SEGREDO_JUSTICA: "Segredo de justiça",
  NUMERO_INVALIDO: "Número de processo inválido",
};

export function rotularMotivo(motivo: string): string {
  return ROTULO_MOTIVO_ERRO[motivo] ?? motivo;
}
