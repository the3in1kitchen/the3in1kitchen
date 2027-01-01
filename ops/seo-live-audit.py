#!/usr/bin/env python3
"""Owner-operated, read-only live SEO audit. No analytics, cookies or login.
Run: python3 ops/seo-live-audit.py --output /tmp/3in1kitchen-seo.json
Only this site's canonical sitemap URLs are fetched. No requests to user accounts.
The test is technical crawl verification, NOT a Google indexing or Rich Results test.
"""
import argparse
import concurrent.futures
import json
import pathlib
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter
from datetime import datetime, timezone
from html.parser import HTMLParser

BASE = "https://the3in1kitchen.com"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
UA = "3in1Kitchen owner SEO audit (contact: the3in1kitchen@gmail.com)"
OG = ("og:title", "og:description", "og:url", "og:type", "og:site_name", "og:locale")

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.canonicals = []
        self.meta = {}
        self.title = ""
        self.in_title = False
        self.in_schema = False
        self.buf = ""
        self.schemas = []
    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "link" and "canonical" in values.get("rel", "").split():
            self.canonicals.append(values.get("href"))
        if tag == "meta":
            key = values.get("name") or values.get("property")
            if key:
                self.meta[key] = values.get("content", "")
        if tag == "title":
            self.in_title = True
        if tag == "script" and values.get("type") == "application/ld+json":
            self.in_schema = True
            self.buf = ""
    def handle_data(self, value):
        if self.in_title:
            self.title += value
        if self.in_schema:
            self.buf += value
    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script" and self.in_schema:
            self.in_schema = False
            try:
                self.schemas.append(json.loads(self.buf))
            except json.JSONDecodeError:
                self.schemas.append({"invalid_json_ld": True})

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def fetch(url):
    opener = urllib.request.build_opener(NoRedirect())
    request = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,application/xml,text/plain,*/*"})
    try:
        with opener.open(request, timeout=20) as response:
            return response.status, response.headers, response.read()
    except urllib.error.HTTPError as response:
        return response.code, response.headers, response.read()

def valid_url(url):
    parsed = urllib.parse.urlsplit(url)
    return parsed.scheme == "https" and parsed.netloc == "the3in1kitchen.com" and not parsed.query and not parsed.fragment and parsed.path.startswith("/")

def audit_page(url):
    try:
        status, headers, body = fetch(url)
        p = Page()
        p.feed(body.decode("utf-8", errors="replace"))
        recipe = next((obj for obj in p.schemas if isinstance(obj, dict) and obj.get("@type") == "Recipe"), None)
        path = urllib.parse.urlsplit(url).path
        recipe_path = path.endswith(".html") and path.startswith(("/tarif/", "/en/recipes/", "/es/recetas/", "/pt/receitas/"))
        issues = []
        if status != 200: issues.append("http_" + str(status))
        if not headers.get("Content-Type", "").lower().startswith("text/html"): issues.append("not_html")
        if p.canonicals != [url]: issues.append("canonical")
        if not p.title.strip() or not p.meta.get("description", "").strip(): issues.append("title_or_description")
        if any(not p.meta.get(key, "").strip() for key in OG) or p.meta.get("og:url") != url: issues.append("open_graph")
        if "noindex" in (p.meta.get("robots","") + " " + headers.get("X-Robots-Tag","")).lower(): issues.append("noindex")
        if any(isinstance(obj,dict) and obj.get("invalid_json_ld") for obj in p.schemas): issues.append("invalid_json_ld")
        if recipe_path:
            if not recipe or any(not recipe.get(k) for k in ("name","totalTime","recipeYield","recipeIngredient","recipeInstructions")) or len(recipe.get("recipeIngredient",[])) != 3:
                issues.append("incomplete_recipe")
            elif recipe.get("url") != url:
                issues.append("recipe_url")
        return {"url":url,"status":status,"canonical":p.canonicals,"title":p.title,"description":p.meta.get("description"),"og":{k:p.meta.get(k) for k in OG},"recipe":recipe_path,"recipe_schema":bool(recipe),"recipe_image":bool(recipe and recipe.get("image")),"issues":issues}
    except Exception as exc:
        return {"url":url,"issues":["fetch_error"],"error":str(exc)}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workers",type=int,default=4,choices=range(1,9))
    parser.add_argument("--output",type=pathlib.Path,required=True)
    args=parser.parse_args()
    sitemap_status,_,xml=fetch(BASE+"/sitemap.xml")
    robots_status,_,robots_body=fetch(BASE+"/robots.txt")
    if sitemap_status!=200 or robots_status!=200: raise SystemExit("Unable to load sitemap or robots.txt")
    robots=robots_body.decode("utf-8","replace")
    if "Sitemap: "+BASE+"/sitemap.xml" not in robots or any(line.split(":",1)[1].strip() for line in robots.splitlines() if line.lower().startswith("disallow:")):
        raise SystemExit("Robots configuration requires review")
    root=ET.fromstring(xml)
    urls=[item.text for item in root.findall(NS+"url/"+NS+"loc")]
    if not urls or len(urls)!=len(set(urls)) or any(not u or not valid_url(u) for u in urls):
        raise SystemExit("Empty, duplicate or noncanonical sitemap entry")
    rows=[]
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        for row in pool.map(audit_page,urls):
            rows.append(row)
            if len(rows)%50==0: print(f"{len(rows)}/{len(urls)} checked",flush=True)
    title_counts=Counter(r.get("title") for r in rows if r.get("title"))
    desc_counts=Counter(r.get("description") for r in rows if r.get("description"))
    for row in rows:
        if title_counts[row.get("title")]>1:row["issues"].append("duplicate_title")
        if desc_counts[row.get("description")]>1:row["issues"].append("duplicate_description")
    summary={"checked_utc":datetime.now(timezone.utc).isoformat(),"sitemap_status":sitemap_status,"robots_status":robots_status,"url_count":len(urls),"http_200":sum(r.get("status")==200 for r in rows),"self_canonical":sum(r.get("canonical")==[r["url"]] for r in rows),"recipe_pages":sum(bool(r.get("recipe")) for r in rows),"recipe_schemas":sum(bool(r.get("recipe_schema")) for r in rows),"recipe_pages_with_image":sum(bool(r.get("recipe_image")) for r in rows),"technical_issue_pages":sum(bool(r["issues"]) for r in rows),"warning":"Image coverage is not a Rich Results verdict; this is not a Google index or traffic report."}
    args.output.write_text(json.dumps({"summary":summary,"pages":rows},ensure_ascii=False,indent=2),encoding="utf-8")
    print(json.dumps(summary,ensure_ascii=False,indent=2))
    return 1 if summary["technical_issue_pages"] else 0

if __name__ == "__main__":
    raise SystemExit(main())
