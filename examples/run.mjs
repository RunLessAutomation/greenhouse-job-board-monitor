// Preview locally by default. --live starts one potentially billable run.
const url = "https://api.apify.com/v2/acts/vmoraga~runless-greenhouse-monitor/runs";
const payload = { boards: ["figma", "cloudflare"], watchlist_id: "launch-demo" };
const args = process.argv.slice(2);

if (!args.length) {
  console.log(JSON.stringify(payload, null, 2));
} else if (args.length === 1 && args[0] === "--live") {
  const token = process.env.APIFY_TOKEN;
  if (!token) throw new Error("Set APIFY_TOKEN before using --live");
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw new Error("Apify HTTP " + response.status);
  const { data } = await response.json();
  console.log("Run ID:", data.id, "Status:", data.status);
} else {
  throw new Error("Usage: node examples/run.mjs [--live]");
}
