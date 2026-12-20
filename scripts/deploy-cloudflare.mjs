import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cliPath = path.join(
  projectRoot,
  "node_modules",
  "@vinext",
  "cloudflare",
  "dist",
  "cli.js"
);

const deploy = spawn(
  process.execPath,
  [cliPath, "deploy", ...process.argv.slice(2)],
  {
    cwd: projectRoot,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_SITE_URL:
        process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
        "https://mohd.mehdi-portfolio.workers.dev",
    },
  }
);

deploy.on("error", (error) => {
  console.error("Could not start the Cloudflare deployment:", error.message);
  process.exitCode = 1;
});

deploy.on("exit", (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});
