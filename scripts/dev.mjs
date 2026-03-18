import { spawn } from "node:child_process";
import process from "node:process";

const isWindows = process.platform === "win32";

function startProcess(label, command, args) {
  const child = spawn(command, args, {
    stdio: "inherit",
    shell: false,
    windowsHide: true,
    env: process.env,
  });

  child.on("exit", (code, signal) => {
    if (signal) {
      console.log(`[${label}] exited with signal ${signal}`);
      return;
    }
    if (code === 0) return;
    console.log(`[${label}] exited with code ${code}`);
  });

  child.on("error", (err) => {
    console.error(`[${label}] failed to start:`, err);
  });

  return child;
}

function shutdown(children) {
  for (const child of children) {
    if (!child || child.killed) continue;

    try {
      if (isWindows) {
        // Ensure child + its subtree are stopped on Windows.
        spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
      } else {
        child.kill("SIGTERM");
      }
    } catch {
      // ignore
    }
  }
}

const children = [];
children.push(startProcess("backend", "node", ["backend/server.js"]));
children.push(
  startProcess("frontend", "node", [
    "./node_modules/vite/bin/vite.js",
    "frontend",
    "--config",
    "frontend/vite.config.js",
    "--host",
  ])
);

const onExit = () => shutdown(children);
process.on("SIGINT", onExit);
process.on("SIGTERM", onExit);
process.on("exit", onExit);
