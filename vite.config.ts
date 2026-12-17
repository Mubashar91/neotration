import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// Scheduled articles go live when a build runs on or after their publish date (UTC).
// The client and SSR builds share one cutoff so a build that crosses midnight stays consistent.
// Override with PUBLISH_DATE=YYYY-MM-DD to preview upcoming articles locally.
function publishCutoff() {
  if (process.env.PUBLISH_DATE) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(process.env.PUBLISH_DATE)) throw new Error("PUBLISH_DATE must look like YYYY-MM-DD");
    return process.env.PUBLISH_DATE;
  }
  // The cache stores "YYYY-MM-DD <written-at ms>". The time is kept inside the file, not taken from
  // its mtime, because a restored build cache can give an old file a fresh mtime.
  const cache = path.resolve(__dirname, "node_modules/.publish-cutoff");
  try {
    const [date, writtenAt] = fs.readFileSync(cache, "utf8").trim().split(" ");
    const age = Date.now() - Number(writtenAt);
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && age >= 0 && age < 15 * 60 * 1000) return date;
  } catch { /* no recent cutoff yet */ }
  const today = new Date().toISOString().slice(0, 10);
  try { fs.writeFileSync(cache, `${today} ${Date.now()}`); } catch { /* read-only install: use today's date */ }
  return today;
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  define: {
    __PUBLISH_CUTOFF__: JSON.stringify(publishCutoff()),
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
