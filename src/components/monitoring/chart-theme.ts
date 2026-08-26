"use client";

import { useTheme } from "@/app/hooks/use-theme-client";

// Paleta dos gráficos de monitoramento.
//
// As três cores de desfecho vêm da paleta de STATUS (estado), não da
// categórica: sucesso, não encontrado e erro são estados do pipeline, e a cor
// de status é reservada justamente para isso. O azul entra no lugar de um
// amarelo para "não encontrado" porque verde↔amarelo é o par que colapsa em
// protanopia (ΔE 3.0–6.3, abaixo do piso de 8); verde↔azul↔vermelho passa em
// todos os checks nos dois temas — separação CVD, piso de visão normal e
// contraste ≥3:1 contra a superfície do card (#ffffff no claro, #0f1b2d no
// escuro).
//
// Ainda assim, nenhum gráfico depende só da cor: todos têm legenda e
// tooltip com rótulo, e os números aparecem também em tabela.
interface ChartColors {
  sucesso: string;
  naoEncontrado: string;
  erro: string;
  // Série única de magnitude (latência, tempo por estágio) — um hue só.
  destaque: string;
  grade: string;
  eixo: string;
  // Cor da superfície do card, usada como "vão" de 2px entre segmentos
  // empilhados: é o vazio que separa as marcas, não um contorno.
  superficie: string;
}

const CORES_CLARO: ChartColors = {
  sucesso: "#0ca30c",
  naoEncontrado: "#2a78d6",
  erro: "#d03b3b",
  destaque: "#2a78d6",
  grade: "#e1e0d9",
  eixo: "#898781",
  superficie: "#ffffff",
};

const CORES_ESCURO: ChartColors = {
  sucesso: "#0ca30c",
  naoEncontrado: "#3987e5",
  erro: "#d03b3b",
  destaque: "#3987e5",
  grade: "#2c2c2a",
  eixo: "#898781",
  superficie: "#0f1b2d",
};

export function useChartColors(): ChartColors {
  const { theme } = useTheme();
  return theme === "dark" ? CORES_ESCURO : CORES_CLARO;
}
