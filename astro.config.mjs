import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tarunkasukurty.github.io",
  base: "/",
  redirects: {
    "/resume/": "/contact/"
  },
  output: "static"
});
