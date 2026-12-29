export type CodeToken = {
  t: "k" | "p" | "key" | "str";
  v: string;
};

export const profileCode: CodeToken[] = [
  { t: "k", v: "const " },
  { t: "key", v: "keisei" },
  { t: "p", v: " = {" },
  { t: "p", v: "\n  " },
  { t: "key", v: "role" },
  { t: "p", v: ": " },
  { t: "str", v: '"Full-Stack Developer"' },
  { t: "p", v: "," },
  { t: "p", v: "\n  " },
  { t: "key", v: "stack" },
  { t: "p", v: ": [" },
  { t: "p", v: "\n    " },
  { t: "str", v: '"TypeScript"' },
  { t: "p", v: "," },
  { t: "p", v: "\n    " },
  { t: "str", v: '"React"' },
  { t: "p", v: "," },
  { t: "p", v: "\n    " },
  { t: "str", v: '"Next.js"' },
  { t: "p", v: "," },
  { t: "p", v: "\n    " },
  { t: "str", v: '"Node.js"' },
  { t: "p", v: "," },
  { t: "p", v: "\n    " },
  { t: "str", v: '"PostgreSQL"' },
  { t: "p", v: "\n  ]," },
  { t: "p", v: "\n  " },
  { t: "key", v: "building" },
  { t: "p", v: ": " },
  { t: "str", v: '"Tanaka Jidosha site"' },
  { t: "p", v: "," },
  { t: "p", v: "\n  " },
  { t: "key", v: "based" },
  { t: "p", v: ": " },
  { t: "str", v: '"Vancouver, BC"' },
  { t: "p", v: "\n}" },
];

export function escapeCode(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
}

export function renderProfileCode(tokens: readonly CodeToken[] = profileCode): string {
  return tokens.map((token) => `<span class="${token.t}">${escapeCode(token.v)}</span>`).join("");
}
