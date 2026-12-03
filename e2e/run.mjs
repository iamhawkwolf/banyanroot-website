// Builds the site, starts a mock of Google's endpoint and two servers, runs Playwright, cleans up.
//   :3200  correct Google form id  (happy path)
//   :3201  deliberately broken id  (fallback path)
import { spawn, spawnSync } from "node:child_process";
import { openSync, readFileSync } from "node:fs";

const ENTRIES = {
  name: "entry.1001", email: "entry.1002", phone: "entry.1003", consultancy: "entry.1004", city: "entry.1005",
  clientCount: "entry.1006", teamSize: "entry.1007", interests: "entry.1008", message: "entry.1009",
  consent: "entry.1010", consentText: "entry.1011", pageUrl: "entry.1012", utmSource: "entry.1013",
  utmMedium: "entry.1014", utmCampaign: "entry.1015", submittedAt: "entry.1016",
};
const baseEnv = {
  ...process.env,
  NEXT_DIST_DIR: ".next-e2e",
  GOOGLE_FORM_ENTRIES: JSON.stringify(ENTRIES),
  GOOGLE_FORM_BASE_URL: "http://127.0.0.1:4010/forms/d/e",
  NEXT_PUBLIC_CONTACT_EMAIL: "hello@test.banyanroot.example",
  NEXT_PUBLIC_WHATSAPP_NUMBER: "919000000000",
  NEXT_PUBLIC_SHOW_PLACEHOLDERS: "false",
};

if (process.env.SKIP_BUILD !== "1") {
  console.log("Building into .next-e2e ...");
  const build = spawnSync("npx", ["next", "build"], { env: baseEnv, stdio: "inherit" });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

const children = [];
const start = (cmd, args, env, logFile) => {
  const out = logFile ? openSync(logFile, "w") : "ignore";
  const c = spawn(cmd, args, { env, stdio: ["ignore", out, out] });
  children.push(c);
  return c;
};
start("node", ["e2e/mock-google.mjs"], { ...baseEnv, MOCK_FORM_ID: "TESTFORM", MOCK_PORT: "4010" });
start("npx", ["next", "start", "-p", "3200"], { ...baseEnv, GOOGLE_FORM_ID: "TESTFORM" });
const FALLBACK_LOG = ".next-e2e/fallback-server.log";
start("npx", ["next", "start", "-p", "3201"], { ...baseEnv, GOOGLE_FORM_ID: "WRONG-ID" }, FALLBACK_LOG);

const wait = async (url) => {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(url)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Server did not start: " + url);
};
let code = 1;
try {
  await Promise.all([wait("http://127.0.0.1:3200/"), wait("http://127.0.0.1:3201/"), wait("http://127.0.0.1:4010/__received")]);
  const t = spawnSync("npx", ["playwright", "test", "--trace", "off", ...process.argv.slice(2)], { env: baseEnv, stdio: "inherit" });
  code = t.status ?? 1;

  // The fallback must leave a record of the lead in the server log, without the message text.
  const log = readFileSync(FALLBACK_LOG, "utf8");
  const line = log.split("\n").find((l) => l.includes("[lead-fallback]"));
  if (!line) {
    console.error("FAIL: no [lead-fallback] line in the server log");
    code = 1;
  } else if (line.includes("Please call after 5 pm") || line.includes('"message"')) {
    console.error("FAIL: the message text was logged");
    code = 1;
  } else {
    console.log("OK: fallback logged the lead without the message ->", line.slice(0, 160) + "...");
  }
} finally {
  for (const c of children) c.kill("SIGTERM");
  spawnSync("pkill", ["-f", "next-server"]);
}
process.exit(code);
