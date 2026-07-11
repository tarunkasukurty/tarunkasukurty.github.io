import { defineConfig } from "astro/config";

const site = process.env.SITE_URL || "https://tarunkasukurty.github.io";
const base = process.env.BASE_PATH || "/project-manager-portfolio-2026";

export default defineConfig({
  site,
  base,
  redirects: {
    "/resume/": `${base}/contact/`
  },
  output: "static"
});
