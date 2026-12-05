/**
 * Primitivos: a matéria-prima visual da Ali UI (valores brutos, sem significado).
 *
 * Placeholder: todos os valores são provisórios e neutros. Para trocar a identidade
 * visual, edite este arquivo e o mapeamento em `semantic.ts`.
 *
 * Componentes NUNCA usam primitivos: eles só existem para alimentar os tokens
 * semânticos e para a documentação no Storybook. Por isso não viram variáveis CSS.
 */

/**
 * Neutros para o tema claro, em 11 passos: cinza puro nos tons claros e um leve tom frio nos
 * escuros. A chave indica a luminosidade: 50 é o mais claro e 950 o mais escuro.
 */
export const neutralLight = {
  50: "#ffffff",
  100: "#fafafa",
  200: "#ececec",
  300: "#dedede",
  400: "#8e8e8e",
  500: "#636363",
  600: "#545454",
  700: "#454646",
  800: "#353939",
  900: "#262c2c",
  950: "#0f1113",
} as const;

/** Neutros para o tema escuro: cinzas azulados, do mais claro (50) ao quase preto (950). */
export const neutralDark = {
  50: "#f3f2f5",
  100: "#d1d1dd",
  200: "#b1b1c3",
  300: "#9094ab",
  400: "#7b829d",
  500: "#535e7b",
  600: "#354563",
  700: "#2b384d",
  800: "#212a37",
  900: "#161c23",
  950: "#0d0f12",
} as const;

/** Verde-azulado (teal): a cor de marca padrão da Ali UI. */
export const teal = {
  50: "#f2fdf8",
  100: "#dff9ed",
  200: "#c6f2df",
  300: "#a9eacf",
  400: "#88dfbd",
  500: "#66d4ac",
  600: "#45ca9e",
  700: "#26bf92",
  800: "#219381",
  900: "#1b6967",
  950: "#133b41",
} as const;

/**
 * Cor de marca: um apelido para a paleta da marca, hoje o teal. Os tokens de marca apontam
 * para ela. Outras paletas podem fazer o papel de marca sem mudar os tokens (veja
 * `brandPalettes` em semantic.ts e o atributo `data-brand` no CSS).
 */
export const primary = teal;

/** Vermelho para erros e ações destrutivas. */
export const red = {
  50: "#fff0f1",
  100: "#ffdee0",
  200: "#ffa8ab",
  300: "#ff888c",
  400: "#ff6a6e",
  500: "#f94e54",
  600: "#f0353b",
  700: "#cd2a3b",
  800: "#a92038",
  900: "#841731",
  950: "#5e0f28",
} as const;

/** Verde para sucesso e confirmações. */
export const green = {
  50: "#f3ffe6",
  100: "#e2ffc0",
  200: "#d0ff9d",
  300: "#bffd7c",
  400: "#adf65e",
  500: "#9bee42",
  600: "#89e328",
  700: "#63be1e",
  800: "#429816",
  900: "#28710e",
  950: "#134808",
} as const;

/** Laranja para avisos. */
export const orange = {
  50: "#fff7f0",
  100: "#ffe1c8",
  200: "#ffcca0",
  300: "#ffb878",
  400: "#ffa352",
  500: "#ff9033",
  600: "#ff7c17",
  700: "#d26310",
  800: "#a64b0a",
  900: "#793405",
  950: "#4d1f02",
} as const;

/** Amarelo para destaques informativos e atenção leve. */
export const yellow = {
  50: "#fffff0",
  100: "#ffffc8",
  200: "#fffca0",
  300: "#fff778",
  400: "#fff052",
  500: "#ffe733",
  600: "#ffdc17",
  700: "#d3a11e",
  800: "#aa7422",
  900: "#855123",
  950: "#623821",
} as const;

/** Azul para informações. */
export const blue = {
  50: "#eefcff",
  100: "#cdf5fe",
  200: "#ace9fd",
  300: "#8bdafc",
  400: "#6bc6fc",
  500: "#4ab0fb",
  600: "#2995fa",
  700: "#2172c9",
  800: "#195298",
  900: "#103466",
  950: "#081935",
} as const;

/** Rosa vivo (pink): só cor de marca (data-brand="pink"). */
export const pink = {
  50: "#fff0f7",
  100: "#ffdcee",
  200: "#ffb8dd",
  300: "#ff93cb",
  400: "#ff6db8",
  500: "#fb4aa4",
  600: "#f02a90",
  700: "#d0187a",
  800: "#a81265",
  900: "#800d4f",
  950: "#560838",
} as const;

/** Roxo (purple): só cor de marca (data-brand="purple"). */
export const purple = {
  50: "#f7f2ff",
  100: "#ede2ff",
  200: "#dcc7ff",
  300: "#c7a6ff",
  400: "#b084ff",
  500: "#9a63fb",
  600: "#8545f0",
  700: "#6f32d6",
  800: "#5826ab",
  900: "#411c80",
  950: "#2a1256",
} as const;

/** Azul elétrico (electric): azul mais saturado que o `blue`, só cor de marca. */
export const electric = {
  50: "#eef3ff",
  100: "#dbe6ff",
  200: "#b8ccff",
  300: "#92afff",
  400: "#6b8fff",
  500: "#4a70ff",
  600: "#2f55ff",
  700: "#2e5cff",
  800: "#2140e0",
  900: "#1a2fb0",
  950: "#111d70",
} as const;

/** Preto (black): cinzas frios, só cor de marca. Os degradês usam o mesmo passo (veja `stepGradientBrands`), como no roxo e no azul elétrico. */
export const black = {
  50: "#f6f7f8",
  100: "#e9ebee",
  200: "#d3d7dc",
  300: "#b6bcc4",
  400: "#959ca6",
  500: "#757d88",
  600: "#5a616b",
  700: "#3d434b",
  800: "#2a2f35",
  900: "#1b1f24",
  950: "#0e1013",
} as const;

/**
 * Famílias de fonte. A DM Sans (licença OFL) vem do pacote @fontsource-variable/dm-sans,
 * carregado em tokens.css; as outras fontes são reservas caso ela não carregue.
 */
export const fontFamily = {
  "dm-sans": '"DM Sans Variable", ui-sans-serif, system-ui, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
} as const;

/** Tamanhos de fonte. A chave é o valor em pixels. */
export const fontSize = {
  10: "0.625rem",
  12: "0.75rem",
  14: "0.875rem",
  16: "1rem",
  20: "1.25rem",
  24: "1.5rem",
  30: "1.875rem",
  48: "3rem",
} as const;

/** Alturas de linha (multiplicador do tamanho da fonte). */
export const lineHeight = {
  100: "1",
  110: "1.1",
  125: "1.25",
  150: "1.5",
} as const;

/** Espaçamento entre letras, em em (0.01em = 1%). Por enquanto só o padrão. */
export const letterSpacing = {
  0: "0em",
} as const;

/** Pesos de fonte. */
export const fontWeight = {
  400: "400",
  500: "500",
  600: "600",
} as const;

/** Durações de animação. A chave é o valor em milissegundos. */
export const duration = {
  0: "0ms",
  100: "100ms",
  150: "150ms",
  200: "200ms",
  300: "300ms",
  500: "500ms",
} as const;
