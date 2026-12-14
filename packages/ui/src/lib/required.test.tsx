// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import axe from "axe-core";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { Combobox } from "../combobox/Combobox.tsx";
import { Input } from "../input/Input.tsx";
import { MultiSelect } from "../multi-select/MultiSelect.tsx";
import { NumberInput } from "../number-input/NumberInput.tsx";
import { RadioGroup, RadioGroupItem } from "../radio-group/RadioGroup.tsx";
import { SegmentedControl, SegmentedControlItem } from "../segmented-control/SegmentedControl.tsx";
import { Select, SelectItem } from "../select/Select.tsx";
import { Textarea } from "../textarea/Textarea.tsx";

afterEach(cleanup);

// O MultiSelect mede as tags com ResizeObserver, que o jsdom não tem.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const options = [
  { value: "a", label: "A" },
  { value: "b", label: "B" },
];

/** Cada campo com label, obrigatório ou não, e o papel (role) do controle que leva o aviso. */
const fields: [string, string, (required?: boolean) => ReactElement][] = [
  ["Input", "textbox", (required) => <Input label="Valor" required={required} />],
  ["Textarea", "textbox", (required) => <Textarea label="Valor" required={required} />],
  ["NumberInput", "spinbutton", (required) => <NumberInput label="Valor" required={required} />],
  [
    "Select",
    "combobox",
    (required) => (
      <Select label="Valor" required={required}>
        <SelectItem value="a">A</SelectItem>
      </Select>
    ),
  ],
  [
    "Combobox",
    "combobox",
    (required) => <Combobox label="Valor" options={options} required={required} />,
  ],
  [
    "RadioGroup",
    "radiogroup",
    (required) => (
      <RadioGroup label="Valor" required={required}>
        <RadioGroupItem value="a" label="A" />
      </RadioGroup>
    ),
  ],
  [
    "SegmentedControl",
    "radiogroup",
    (required) => (
      <SegmentedControl label="Valor" required={required}>
        <SegmentedControlItem value="a">A</SegmentedControlItem>
      </SegmentedControl>
    ),
  ],
];

describe("MultiSelect required", () => {
  it('mostra o "*" e põe "obrigatório" no nome do botão, que não aceita aria-required', () => {
    const { container } = render(<MultiSelect label="Valor" options={options} required />);
    expect(container.querySelector("[data-slot=required]")?.textContent).toBe(" *");
    const trigger = screen.getByRole("button", {
      name: "Valor obrigatório Nenhuma opção escolhida",
    });
    expect(trigger.hasAttribute("aria-required")).toBe(false);
  });

  it("sem required, o nome é só o label e o que está escolhido", () => {
    render(<MultiSelect label="Valor" options={options} />);
    expect(screen.getByRole("button", { name: "Valor Nenhuma opção escolhida" })).toBeTruthy();
  });

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<MultiSelect label="Valor" options={options} required />);
    const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});

describe.each(fields)("%s required", (_name, role, field) => {
  it('mostra um "*" vermelho depois do label, escondido do leitor de tela', () => {
    const { container } = render(field(true));
    const mark = container.querySelector("[data-slot=required]");
    expect(mark?.textContent).toBe(" *");
    expect(mark?.getAttribute("aria-hidden")).toBe("true");
    expect(mark?.className).toContain("text-danger");
  });

  it("avisa o leitor de tela com aria-required, sem a validação do navegador", () => {
    const { container } = render(field(true));
    const control = screen.getByRole(role, { name: "Valor" });
    expect(control.getAttribute("aria-required")).toBe("true");
    expect(container.querySelector("[required]")).toBeNull();
  });

  it("sem required, nem o * nem o aviso", () => {
    const { container } = render(field());
    expect(container.querySelector("[data-slot=required]")).toBeNull();
    expect(screen.getByRole(role, { name: "Valor" }).hasAttribute("aria-required")).toBe(false);
  });

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(field(true));
    const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });
});
