// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IconButton } from "./IconButton.tsx";

afterEach(cleanup);

/** Violações de acessibilidade (o contraste de cor é testado nos tokens). */
async function violations(container: HTMLElement) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  return result.violations.map((v) => v.id);
}

const icon = <svg data-testid="icon" />;

describe("IconButton", () => {
  it("tem o nome do aria-label e não envia formulários sem querer", () => {
    render(<IconButton aria-label="Fechar" icon={icon} />);
    const button = screen.getByRole("button", { name: "Fechar" });
    expect(button.getAttribute("type")).toBe("button");
  });

  it("esconde o ícone do leitor de tela", () => {
    render(<IconButton aria-label="Fechar" icon={icon} />);
    expect(screen.getByTestId("icon").parentElement?.getAttribute("aria-hidden")).toBe("true");
  });

  it("funciona com mouse e teclado (Tab, Enter, Espaço)", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton aria-label="Fechar" icon={icon} onClick={onClick} />);

    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button"));
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("desabilitado não recebe clique nem foco", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton aria-label="Fechar" icon={icon} disabled onClick={onClick} />);
    const button = screen.getByRole("button");
    await user.click(button);
    await user.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(button);
  });

  it("o padrão é o ghost", () => {
    render(<IconButton aria-label="Fechar" icon={icon} />);
    const { className } = screen.getByRole("button");
    expect(className).toContain("bg-transparent");
    expect(className).not.toContain("gradient");
  });

  it("aceita as outras variantes do Button", () => {
    render(<IconButton aria-label="Criar" icon={icon} variant="primary" />);
    expect(screen.getByRole("button").className).toContain("bg-gradient-brand");
  });

  it.each([
    ["sm", "h-8", "w-8", "rounded-lg"],
    ["md", "h-10", "w-10", "rounded-xl"],
  ] as const)("tamanho %s é quadrado (%s e %s), sem padding dos lados", (size, h, w, radius) => {
    render(<IconButton aria-label="Fechar" icon={icon} size={size} />);
    const { className } = screen.getByRole("button");
    expect(className).toContain(h);
    expect(className).toContain(w);
    expect(className).toContain(radius);
    expect(className).toContain("px-0");
    expect(className).not.toMatch(/(^|\s)px-[34](\s|$)/);
  });

  it("tem o foco visível na cor de foco", () => {
    render(<IconButton aria-label="Fechar" icon={icon} />);
    const { className } = screen.getByRole("button");
    expect(className).toContain("outline-focus");
    expect(className).toContain("focus-visible:outline-2");
  });

  it("com asChild vira um link, com o ícone dentro", () => {
    render(
      <IconButton asChild aria-label="Início" icon={icon}>
        {/* biome-ignore lint/a11y/useAnchorContent: o nome vem do aria-label do IconButton. */}
        <a href="/" />
      </IconButton>,
    );
    const link = screen.getByRole("link", { name: "Início" });
    expect(link.getAttribute("href")).toBe("/");
    expect(link.getAttribute("type")).toBeNull();
    expect(link.contains(screen.getByTestId("icon"))).toBe(true);
  });

  it("não tem problemas de acessibilidade", async () => {
    const { container } = render(
      <div>
        <IconButton aria-label="Fechar" icon={<svg />} />
        <IconButton aria-label="Criar" icon={<svg />} variant="primary" />
        <IconButton aria-label="Excluir" icon={<svg />} variant="destructive" disabled />
        <IconButton asChild aria-label="Início" icon={<svg />}>
          {/* biome-ignore lint/a11y/useAnchorContent: o nome vem do aria-label do IconButton. */}
          <a href="/" />
        </IconButton>
      </div>,
    );
    expect(await violations(container)).toEqual([]);
  });
});
