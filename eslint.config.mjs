import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Pictures are prepared by hand (public/gali) or resized by Cloudinary, so plain <img> is right here.
  { rules: { '@next/next/no-img-element': 'off' } },
  // The admin loads its lists in effects.
  { files: ['src/app/shop/admin/**'], rules: { 'react-hooks/set-state-in-effect': 'off', 'react-hooks/exhaustive-deps': 'off' } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "seed.js",
  ]),
]);

export default eslintConfig;
