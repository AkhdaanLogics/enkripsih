#!/usr/bin/env node
/**
 * CyloPods Launch File — Final Builder (JavaScript)
 * Jalankan di lokal: node launch.mjs
 * Mengemas kode dari src/ ke direktori build/ agar siap jalan di bawah limit 32 MB.
 */
import { rmSync, mkdirSync, cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const SRC = "src";
const OUT = "build";
const cfgFile = "cylopod.json";
const cfg = existsSync(cfgFile) ? JSON.parse(readFileSync(cfgFile, "utf8")) : {};
const entry = cfg.entrypoint || "index.js";

console.log("[launch] Membersihkan direktori build/ ...");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

let bundled = false;
try {
  // Bundling + minifikasi jika esbuild tersedia (npx esbuild)
  execSync(`npx --yes esbuild ${SRC}/${entry} --bundle --platform=node --target=node22 --minify --outfile=${OUT}/${entry}`, { stdio: "inherit" });
  bundled = true;
} catch {
  console.warn("[launch] esbuild tidak tersedia, menyalin sumber apa adanya.");
}
if (!bundled) cpSync(SRC, OUT, { recursive: true });

// Salin direktori aset statis public/ ke build/public/ bila tersedia
if (existsSync(`${SRC}/public`)) {
  cpSync(`${SRC}/public`, `${OUT}/public`, { recursive: true });
  if (bundled) {
    for (const asset of ["app.js", "styles.css"]) {
      const p = `${OUT}/public/${asset}`;
      if (existsSync(p)) {
        try {
          execSync(`npx --yes esbuild ${p} --minify --allow-overwrite --outfile=${p}`, { stdio: "pipe" });
        } catch {
          /* biarkan file hasil salinan apa adanya */
        }
      }
    }
  }
}

writeFileSync(`${OUT}/.cylopod-build`, JSON.stringify({ builtAt: new Date().toISOString(), entry }));
if (!existsSync(`${OUT}/${entry}`)) {
  console.error(`[launch] GAGAL: entrypoint ${entry} tidak ditemukan di build/`);
  process.exit(1);
}
console.log("[launch] Selesai. Commit & push direktori build/ ke CyloPods.");
