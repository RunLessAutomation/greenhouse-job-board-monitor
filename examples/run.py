"""Preview the request locally or start one Run Less check with --live."""
import argparse
import json
import os
from urllib.request import Request, urlopen

URL = "https://api.apify.com/v2/acts/vmoraga~runless-greenhouse-monitor/runs"
payload = {"boards": ["figma", "cloudflare"], "watchlist_id": "launch-demo"}
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--live", action="store_true", help="Start a potentially billable run")
args = parser.parse_args()
if not args.live:
    print(json.dumps(payload, indent=2))
else:
    token = os.getenv("APIFY_TOKEN")
    if not token:
        parser.error("Set APIFY_TOKEN before using --live")
    request = Request(URL, data=json.dumps(payload).encode(), headers={
        "Authorization": "Bearer " + token, "Content-Type": "application/json"
    })
    with urlopen(request, timeout=30) as response:
        run = json.load(response)["data"]
    print("Run ID:", run["id"], "Status:", run["status"])
