import { defineConfig } from "astro/config";

// TODO: Replace SITE_URL and BASE_PATH during deployment once the GitHub
// username/repository or custom domain is final.
const site = process.env.SITE_URL || "https://example.github.io";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  output: "static"
});
