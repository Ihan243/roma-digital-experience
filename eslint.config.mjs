import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
const config = [
  ...next,
  ...ts,
  {
    ignores: [
      "references/**",
      ".next/**",
      "next-env.d.ts",
      "qa-captures/**",
      "test-results/**",
      "playwright-report/**",
    ],
  },
];
export default config;
