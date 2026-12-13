// Site-wide settings. Two lines matter for the web address:
//   site = the host,  base = the folder the site lives in.
// Result: https://eolus87.github.io/portfolio-site/
//
// If you later move to a custom domain (or rename the repo to eolus87.github.io):
//   site: "https://yourdomain.com"   and delete the `base` line.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://eolus87.github.io",
  base: "/portfolio-site",
});
