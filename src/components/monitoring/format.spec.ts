import {
  formatarDuracao,
  formatarNumero,
  formatarPercentual,
  rotularMotivo,
  rotuloBucket,
} from "./format";

describe("formatarDuracao", () => {
  it("usa a unidade que couber na magnitude", () => {
    expect(formatarDuracao(320)).toBe("320ms");
    expect(formatarDuracao(4_500)).toBe("4.5s");
    expect(formatarDuracao(45_000)).toBe("45s");
    expect(formatarDuracao(90_000)).toBe("1m 30s");
    expect(formatarDuracao(600_000)).toBe("10m");
    expect(formatarDuracao(3_900_000)).toBe("1h 5m");
  });

  it("distingue ausência de dado de zero", () => {
    expect(formatarDuracao(null)).toBe("—");
    expect(formatarDuracao(undefined)).toBe("—");
    expect(formatarDuracao(0)).toBe("0ms");
  });
});

describe("formatarPercentual", () => {
  it("converte a fração em percentual com uma casa", () => {
    expect(formatarPercentual(0.9)).toBe("90.0%");
    expect(formatarPercentual(0.1667)).toBe("16.7%");
  });

  it("não inventa 0% quando não houve amostra", () => {
    expect(formatarPercentual(null)).toBe("—");
  });
});

describe("formatarNumero", () => {
  it("agrupa milhares no padrão brasileiro", () => {
    expect(formatarNumero(1234)).toBe("1.234");
  });
});

describe("rotuloBucket", () => {
  it("inclui o dia quando a janela passa de 24h, para a hora não ser ambígua", () => {
    const rotulo = rotuloBucket("2026-08-26T15", 168);

    expect(rotulo).toMatch(/^\d{2}\/\d{2} \d{2}:\d{2}$/);
  });

  it("mostra só a hora em janelas curtas", () => {
    const rotulo = rotuloBucket("2026-08-26T15", 24);

    expect(rotulo).toMatch(/^\d{2}:\d{2}$/);
  });

  it("devolve o valor original quando o bucket é inválido", () => {
    expect(rotuloBucket("não é bucket", 24)).toBe("não é bucket");
  });
});

describe("rotularMotivo", () => {
  it("traduz os motivos conhecidos do scraping", () => {
    expect(rotularMotivo("PJE_FORA_DO_AR")).toBe("PJe fora do ar");
  });

  it("mostra o código cru quando o motivo é novo", () => {
    expect(rotularMotivo("MOTIVO_NOVO")).toBe("MOTIVO_NOVO");
  });
});
