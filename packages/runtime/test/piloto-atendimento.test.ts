import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { ArquivoDeCenarios, compilar, simular } from "../src/index.js";

const ler = (caminho: string) =>
  JSON.parse(readFileSync(new URL(`../../../${caminho}`, import.meta.url), "utf8"));

describe("piloto de atendimento comercial", () => {
  const plano = compilar(ler("examples/piloto-atendimento.json"));
  const { scenarios } = ArquivoDeCenarios.parse(ler("examples/piloto-atendimento.cenarios.json"));

  for (const cenario of scenarios) {
    it(cenario.name, () => {
      const resultado = simular(plano, cenario);
      expect(resultado.passos.flatMap((passo) => passo.falhas)).toEqual([]);
      expect(resultado.ok).toBe(true);
    });
  }
});
