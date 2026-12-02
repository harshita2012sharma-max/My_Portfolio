"""Refresh the GitHub snapshot the portfolio falls back to.

Writes:
  data/contributions.json  - daily contribution counts for the last year (GitHub's public calendar)
  data/github-cache.json   - public repos (used when the live API is rate-limited)

Run:  python scripts/update_github.py
"""
import json, re, urllib.request
from datetime import date, timedelta
from pathlib import Path

USER = "harshita2012sharma-max"
ROOT = Path(__file__).resolve().parent.parent
UA = {"User-Agent": "portfolio-snapshot"}


def get(url, accept=None):
    headers = dict(UA)
    if accept:
        headers["Accept"] = accept
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
        return r.read().decode("utf-8")


def contributions(year=None):
    """Calendar year like GitHub's profile (default: this year).
    Private-repo work only appears if 'Private contributions' is switched on in the profile's
    Contribution settings; otherwise GitHub shows public activity only."""
    year = year or date.today().year
    html = get(f"https://github.com/users/{USER}/contributions?from={year}-01-01&to={year}-12-31")
    shown = re.search(r'js-contribution-activity-description[^>]*>\s*([\d,]+)\s+contribution', html)
    cells = dict(re.findall(r'data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="(contribution-day-component-[\d-]+)"', html))
    levels = dict(re.findall(r'data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"', html))
    tips = dict(re.findall(r'for="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)<', html))
    days = []
    for d in sorted(cells):
        tip = tips.get(cells[d], "")
        m = re.match(r"(\d+) contribution", tip)
        if not d.startswith(str(year)):
            continue
        days.append({"d": d, "c": int(m.group(1)) if m else 0, "l": int(levels.get(d, 0))})
    total = int(shown.group(1).replace(",", "")) if shown else sum(x["c"] for x in days)
    # streaks
    longest = cur = 0
    for x in days:
        cur = cur + 1 if x["c"] else 0
        longest = max(longest, cur)
    current = 0
    for x in reversed(days):
        if x["c"]:
            current += 1
        elif x["d"] != date.today().isoformat():  # today with 0 doesn't break the streak yet
            break
    best = max(days, key=lambda x: x["c"]) if days else None
    active = sum(1 for x in days if x["c"])
    return {
        "user": USER,
        "year": year,
        "updated": date.today().isoformat(),
        "total": total,
        "active_days": active,
        "current_streak": current,
        "longest_streak": longest,
        "best_day": best,
        "days": days,
    }


def repos():
    data = json.loads(get(f"https://api.github.com/users/{USER}/repos?per_page=100&sort=updated", "application/vnd.github+json"))
    keep = ("name", "description", "language", "html_url", "homepage", "stargazers_count",
            "forks_count", "fork", "updated_at", "created_at", "topics", "archived", "pushed_at")
    return [{k: r.get(k) for k in keep} for r in data]


def languages(repo_list):
    """Every language used inside each repo (not only the primary one)."""
    stats = {}
    for r in repo_list:
        if r["fork"]:
            continue
        langs = json.loads(get(f"https://api.github.com/repos/{USER}/{r['name']}/languages", "application/vnd.github+json"))
        for lang, size in langs.items():
            s = stats.setdefault(lang, {"repos": 0, "bytes": 0})
            s["repos"] += 1
            s["bytes"] += size
    total = sum(1 for r in repo_list if not r["fork"])
    rows = sorted(({"lang": k, **v} for k, v in stats.items()), key=lambda x: (-x["repos"], -x["bytes"]))
    return {"updated": date.today().isoformat(), "repos": total, "languages": rows}


if __name__ == "__main__":
    c = contributions()
    (ROOT / "data" / "contributions.json").write_text(json.dumps(c, separators=(",", ":")), encoding="utf-8")
    print(f"contributions: {c['total']} in {c['year']}, {c['active_days']} active days, "
          f"streak {c['current_streak']} (best {c['longest_streak']})")
    try:
        r = repos()
        (ROOT / "data" / "github-cache.json").write_text(json.dumps(r, indent=1), encoding="utf-8")
        print(f"repos: {len(r)} public ({sum(1 for x in r if not x['fork'])} own)")
        l = languages(r)
        (ROOT / "data" / "languages.json").write_text(json.dumps(l, indent=1), encoding="utf-8")
        print("languages:", ", ".join(f"{x['lang']} {x['repos']}" for x in l["languages"]))
    except Exception as e:  # GitHub allows 60 unauthenticated API calls per hour
        print("repos/languages: kept previous files (", e, ")")
