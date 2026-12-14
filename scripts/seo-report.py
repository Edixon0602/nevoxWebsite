import argparse
import json
import os
import urllib.parse
from datetime import date, timedelta
import requests

CONFIG_DIR = os.path.join(os.path.expanduser("~"), ".config", "claude-seo")
CONFIG_PATH = os.path.join(CONFIG_DIR, "google-api.json")
DEFAULT_CLIENT = os.path.join(CONFIG_DIR, "oauth_client.json")
DEFAULT_TOKEN = os.path.join(CONFIG_DIR, "oauth_token.json")


def load_config():
    cfg = {
        "oauth_client_path": DEFAULT_CLIENT,
        "oauth_token_path": DEFAULT_TOKEN,
        "default_property": "sc-domain:nevox.pro",
        "ga4_property_id": "properties/534669114",
    }
    if os.path.exists(CONFIG_PATH):
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            cfg.update(json.load(f))
    return cfg


def get_access_token(cfg):
    client_path = os.path.expanduser(cfg["oauth_client_path"])
    token_path = os.path.expanduser(cfg["oauth_token_path"])

    if not os.path.exists(client_path) or not os.path.exists(token_path):
        raise SystemExit(
            f"Missing local OAuth credentials in {CONFIG_DIR}. "
            "Keep oauth_client.json and oauth_token.json outside git in ~/.config/claude-seo/."
        )

    with open(client_path, "r", encoding="utf-8") as f:
        raw = json.load(f)
    client = raw.get("installed") or raw.get("web")

    with open(token_path, "r", encoding="utf-8") as f:
        tok = json.load(f)

    if tok.get("refresh_token"):
        r = requests.post(
            client.get("token_uri", "https://oauth2.googleapis.com/token"),
            data={
                "client_id": client["client_id"],
                "client_secret": client["client_secret"],
                "refresh_token": tok["refresh_token"],
                "grant_type": "refresh_token",
            },
            timeout=20,
        )
        if r.ok:
            tok["access_token"] = r.json()["access_token"]
            with open(token_path, "w", encoding="utf-8") as f:
                json.dump(tok, f, indent=2)

    return tok["access_token"]


def main():
    parser = argparse.ArgumentParser(description="Live GSC + GA4 SEO report for nevox.pro")
    parser.add_argument("--days", type=int, default=28, help="Lookback window in days (default: 28)")
    parser.add_argument("--inspect", action="store_true", help="Also run URL Inspection on core URLs")
    args = parser.parse_args()

    cfg = load_config()
    token = get_access_token(cfg)
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

    site_prop = cfg["default_property"]
    ga4_prop = cfg["ga4_property_id"]
    enc_site = urllib.parse.quote(site_prop, safe="")
    end_dt = date.today() - timedelta(days=1)
    start_dt = end_dt - timedelta(days=args.days - 1)

    print(f"=== NEVOX SEO/GEO REPORT ({start_dt} -> {end_dt}) ===\n")

    # 1. GSC Sitemaps
    print("--- GSC SITEMAPS ---")
    r = requests.get(f"https://www.googleapis.com/webmasters/v3/sites/{enc_site}/sitemaps", headers=headers, timeout=20)
    if r.ok:
        for sm in r.json().get("sitemap", []):
            contents = sm.get("contents", [])
            sub = sum(int(c.get("submitted", 0)) for c in contents)
            idx = sum(int(c.get("indexed", 0)) for c in contents)
            print(f"  {sm.get('path')} | lastDownloaded={sm.get('lastDownloaded')} | errors={sm.get('errors')} | submitted={sub} | indexed={idx}")
    else:
        print("  Error:", r.status_code, r.text[:200])

    # 2. GSC Totals
    print(f"\n--- GSC TOTALS ({args.days}d) ---")
    r = requests.post(
        f"https://www.googleapis.com/webmasters/v3/sites/{enc_site}/searchAnalytics/query",
        headers=headers,
        json={"startDate": str(start_dt), "endDate": str(end_dt)},
        timeout=20,
    )
    if r.ok and r.json().get("rows"):
        row = r.json()["rows"][0]
        print(f"  Clicks={row['clicks']} | Impressions={row['impressions']} | CTR={row['ctr']*100:.2f}% | AvgPos={row['position']:.1f}")

    # 3. GSC Top Queries
    print(f"\n--- GSC TOP QUERIES ({args.days}d) ---")
    r = requests.post(
        f"https://www.googleapis.com/webmasters/v3/sites/{enc_site}/searchAnalytics/query",
        headers=headers,
        json={"startDate": str(start_dt), "endDate": str(end_dt), "dimensions": ["query"], "rowLimit": 15},
        timeout=20,
    )
    if r.ok:
        for row in r.json().get("rows", []):
            print(f"  {row['keys'][0]} | clicks={row['clicks']} | impr={row['impressions']} | pos={row['position']:.1f}")

    # 4. GSC Top Pages
    print(f"\n--- GSC TOP PAGES ({args.days}d) ---")
    r = requests.post(
        f"https://www.googleapis.com/webmasters/v3/sites/{enc_site}/searchAnalytics/query",
        headers=headers,
        json={"startDate": str(start_dt), "endDate": str(end_dt), "dimensions": ["page"], "rowLimit": 15},
        timeout=20,
    )
    if r.ok:
        for row in r.json().get("rows", []):
            print(f"  {row['keys'][0]} | clicks={row['clicks']} | impr={row['impressions']} | pos={row['position']:.1f}")

    # 5. Optional URL Inspection
    if args.inspect:
        print("\n--- GSC URL INSPECTION ---")
        for u in [
            "https://nevox.pro/",
            "https://nevox.pro/desarrollo-software",
            "https://nevox.pro/automatizacion",
            "https://nevox.pro/blog",
            "https://nevox.pro/blog/cuanto-cuesta-desarrollar-software-a-medida-venezuela",
        ]:
            r = requests.post(
                "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
                headers=headers,
                json={"inspectionUrl": u, "siteUrl": site_prop},
                timeout=20,
            )
            if r.ok:
                res = r.json().get("inspectionResult", {}).get("indexStatusResult", {})
                print(f"  {u} => {res.get('verdict')} | {res.get('coverageState')} | canonical={res.get('googleCanonical')}")

    # 6. GA4 Report
    def run_ga4(body):
        res = requests.post(
            f"https://analyticsdata.googleapis.com/v1beta/{ga4_prop}:runReport",
            headers=headers,
            json=body,
            timeout=20,
        )
        return res.json().get("rows", []) if res.ok else []

    print(f"\n--- GA4 SUMMARY ({args.days}d) [{ga4_prop}] ---")
    rows = run_ga4({
        "dateRanges": [{"startDate": f"{args.days}daysAgo", "endDate": "today"}],
        "metrics": [
            {"name": "activeUsers"},
            {"name": "sessions"},
            {"name": "screenPageViews"},
            {"name": "engagementRate"},
        ],
    })
    if rows:
        v = [m["value"] for m in rows[0]["metricValues"]]
        print(f"  Users={v[0]} | Sessions={v[1]} | PageViews={v[2]} | EngagementRate={float(v[3])*100:.1f}%")

    print(f"\n--- GA4 CHANNELS ({args.days}d) ---")
    for row in run_ga4({
        "dateRanges": [{"startDate": f"{args.days}daysAgo", "endDate": "today"}],
        "dimensions": [{"name": "sessionDefaultChannelGroup"}],
        "metrics": [{"name": "sessions"}, {"name": "activeUsers"}],
        "limit": 10,
    }):
        print(f"  {row['dimensionValues'][0]['value']}: sessions={row['metricValues'][0]['value']} | users={row['metricValues'][1]['value']}")

    print(f"\n--- GA4 EVENTS ({args.days}d) ---")
    for row in run_ga4({
        "dateRanges": [{"startDate": f"{args.days}daysAgo", "endDate": "today"}],
        "dimensions": [{"name": "eventName"}],
        "metrics": [{"name": "eventCount"}],
        "limit": 15,
    }):
        print(f"  {row['dimensionValues'][0]['value']}: {row['metricValues'][0]['value']}")


if __name__ == "__main__":
    main()
