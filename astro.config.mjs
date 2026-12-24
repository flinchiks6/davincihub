import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ site: "https://flinchiks6.github.io", base: "/davincihub", vite: { plugins: [tailwindcss()] } });