// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it } from "vitest";
import { BankLogo, banks } from "./BankLogo.tsx";

afterEach(cleanup);

async function violations(container: HTMLElement) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  return result.violations.map((v) => v.id);
}

describe("BankLogo", () => {
  it("traz os 8 bancos do Finanças, cada um com o logo embutido", () => {
    expect(banks.map((b) => b.id)).toEqual([
      "nubank",
      "xp",
      "itau",
      "amazon",
      "c6",
      "picpay",
      "wise",
      "revolut",
    ]);
    for (const b of banks) {
      const { container } = render(<BankLogo bank={b.id} />);
      expect(container.querySelector("img")?.getAttribute("src")).toMatch(
        /^data:image\/png;base64,/,
      );
      cleanup();
    }
  });

  it("sem label é decorativo", () => {
    const { container } = render(<BankLogo bank="nubank" />);
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img.getAttribute("alt")).toBe("");
    expect(img.getAttribute("aria-hidden")).toBe("true");
  });

  it("com label, o leitor de tela anuncia o banco", () => {
    render(<BankLogo bank="xp" label="XP" />);
    expect(screen.getByRole("img", { name: "XP" })).toBeTruthy();
  });

  it("banco fora da lista, ou nenhum, mostra o ícone genérico", () => {
    const { container, rerender } = render(<BankLogo bank="banco-x" />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("svg")).toBeTruthy();
    rerender(<BankLogo bank={null} label="Banco" />);
    expect(screen.getByRole("img", { name: "Banco" }).tagName.toLowerCase()).toBe("svg");
  });

  it.each([
    ["sm", "size-3"],
    ["md", "size-5"],
    ["lg", "size-6"],
  ] as const)("tamanho %s usa %s", (size, cls) => {
    const { container } = render(<BankLogo bank="c6" size={size} />);
    expect(container.querySelector("img")?.className).toContain(cls);
  });

  it("não tem problemas de acessibilidade", async () => {
    const { container } = render(
      <div>
        <BankLogo bank="nubank" />
        <BankLogo bank="xp" label="XP" />
        <BankLogo bank="outro" />
        <BankLogo bank="outro" label="Outro banco" />
      </div>,
    );
    expect(await violations(container)).toEqual([]);
  });
});
