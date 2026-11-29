// Bundles the service into one CommonJS file (dist/worksuite-ai.cjs), the input of the Node SEA build.
import { build } from "esbuild";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Extra licence public keys, from the build's WS_LICENSE_PUBLIC_KEYS (a repository variable): raw 32-byte Ed25519
// keys, base64, comma-separated, added to the License Manager's ws-lic-1 that src/signing.ts pins in code. A malformed
// one stops the build rather than shipping an app that rejects every licence.
// The License Manager publishes its keys (GET /api/v1/keys) in base64url; they are normalised to base64 here.
const licenseKeys = (process.env.WS_LICENSE_PUBLIC_KEYS || "").split(",").map((s) => s.trim()).filter(Boolean)
  .map((k) => (/[-_]/.test(k) || !/=$/.test(k) ? Buffer.from(k, "base64url").toString("base64") : k));
for (const k of licenseKeys) {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(k) || Buffer.from(k, "base64").length !== 32) {
    console.error(`WS_LICENSE_PUBLIC_KEYS: "${k}" is not a base64 Ed25519 public key (32 bytes)`);
    process.exit(1);
  }
}
// Which licence server the build talks to (WS_LICENSE_AUTHORITY, a repository variable): "dc" (the Download
// Center, the default) or "lm" (the License Manager, after its cut-over). Anything else stops the build.
const licenseAuthority = (process.env.WS_LICENSE_AUTHORITY || "dc").trim().toLowerCase();
if (licenseAuthority !== "dc" && licenseAuthority !== "lm") {
  console.error(`WS_LICENSE_AUTHORITY: "${licenseAuthority}" is not dc or lm`);
  process.exit(1);
}
console.log(`Licence server: ${licenseAuthority}`);
console.log(`Licence keys pinned: ws-lic-1 (in code)${licenseKeys.length ? ` + ${licenseKeys.length} from WS_LICENSE_PUBLIC_KEYS` : ""}`);
await build({
  entryPoints: [resolve(root, "src/cli.ts")],
  outfile: resolve(root, "dist/worksuite-ai.cjs"),
  bundle: true, platform: "node", target: "node22", format: "cjs", minify: false, sourcemap: false, legalComments: "eof",
  alias: { "@worksuite/sinhala-core": resolve(root, "../sinhala/core/src/index.ts") },
  // ws's optional native helpers and pdf.js's optional canvas (drawing, unused: only text is read)
  external: ["bufferutil", "utf-8-validate", "canvas"],
  define: { __WS_LICENSE_PUBLIC_KEYS__: JSON.stringify(licenseKeys.join(",")), __WS_LICENSE_AUTHORITY__: JSON.stringify(licenseAuthority) },
  logLevel: "info",
});
