// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "../button/Button.tsx";
import { Panel } from "./Panel.tsx";

afterEach(cleanup);

/** Violações de acessibilidade (o contraste de cor é testado nos tokens). */
async function violations(container: HTMLElement) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  return result.violations.map((v) => v.id);
}

function Full() {
  return (
    <Panel
      icon={<svg data-testid="icon" />}
      title="Receitas"
      description="O que entrou no mês."
      action={
        <Button variant="ghost" size="sm">
          Ver todas
        </Button>
      }
      footer={<Button variant="secondary">Nova receita</Button>}
    >
      <p>Conteúdo</p>
    </Panel>
  );
}

describe("Panel", () => {
  it("é uma seção nomeada pelo título, que é um h2", () => {
    render(<Full />);
    const section = screen.getByRole("region", { name: "Receitas" });
    expect(section.tagName).toBe("SECTION");
    expect(screen.getByRole("heading", { level: 2, name: "Receitas" })).toBeTruthy();
  });

  it("titleAs muda o nível do título", () => {
    render(<Panel title="Faturas" titleAs="h3" />);
    expect(screen.getByRole("heading", { level: 3, name: "Faturas" })).toBeTruthy();
  });

  it("canto de 16px, contorno sutil, 16px de respiro e 16px entre as partes", () => {
    render(<Full />);
    const { className } = screen.getByRole("region");
    for (const c of ["rounded-2xl", "border-subtle", "bg-surface-raised", "p-4", "gap-4"])
      expect(className).toContain(c);
  });

  it("título em title-sm numa linha só; descrição em body-md apagado", () => {
    render(<Full />);
    const title = screen.getByRole("heading");
    expect(title.className).toContain("text-title-sm");
    expect(title.className).toContain("truncate");
    expect(screen.getByText("O que entrou no mês.").className).toContain("text-subtle");
  });

  it("o ícone é decorativo, com 24px", () => {
    render(<Full />);
    const wrapper = screen.getByTestId("icon").parentElement;
    expect(wrapper?.getAttribute("aria-hidden")).toBe("true");
    expect(wrapper?.className).toContain("[&_svg]:size-6");
  });

  it("mostra a ação, o conteúdo e o rodapé de largura total, nessa ordem", () => {
    render(<Full />);
    const action = screen.getByRole("button", { name: "Ver todas" });
    const content = screen.getByText("Conteúdo");
    const footer = screen.getByRole("button", { name: "Nova receita" });
    expect(action.compareDocumentPosition(content) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(content.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(footer.parentElement?.className).toContain("[&>*]:w-full");
  });

  it("sem descrição, conteúdo ou rodapé, não deixa caixas vazias", () => {
    const { container } = render(<Panel title="Só título" />);
    const section = container.querySelector("section");
    expect(section?.children).toHaveLength(1);
    expect(container.querySelector("p")).toBeNull();
  });

  it("junta o className de fora sem perder o estilo", () => {
    render(<Panel title="Painel" className="w-md" />);
    const { className } = screen.getByRole("region");
    expect(className).toContain("w-md");
    expect(className).toContain("rounded-2xl");
  });

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Full />);
    expect(await violations(container)).toEqual([]);
  });
});
