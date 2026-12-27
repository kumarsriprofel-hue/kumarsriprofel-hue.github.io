"""Build search-engine content from content/site.json.

Writes into index.html (between marker comments):
  * <!--LD:START--> ... <!--LD:END-->       JSON-LD structured data (Person, WebSite, Kumar Math)
  * <!--STATIC:START--> ... <!--STATIC:END--> plain-HTML copy of the page text for crawlers
and regenerates sitemap.xml.

Runs locally (py tools/build_seo.py) and automatically in GitHub Actions whenever
content/site.json changes (for example after an edit in the Pages CMS admin panel).
Uses only the Python standard library.
"""
import datetime
import html
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://kumarsriprofel-hue.github.io/"


def clean(s):
    """Strip the **bold** / *highlight* markers used in the content file."""
    return re.sub(r"\*+", "", str(s or "")).strip()


def e(s):
    return html.escape(clean(s), quote=True)


def absolute(u):
    u = str(u or "").strip()
    if not u:
        return ""
    if re.match(r"^https?://", u):
        return u
    return SITE + u.lstrip("/")


def build_static(d):
    p, a = d.get("profile", {}), d.get("about", {})
    f, ex = d.get("founder", {}), d.get("experience", {})
    pr, pb, sk = d.get("projects", {}), d.get("publications", {}), d.get("skills", {})
    out = ['<div class="seo-static wrap">',
           f'<h1>{e(p.get("name"))} – Civil Engineering, RUET</h1>',
           f'<p>{e(p.get("intro"))}</p>']
    for para in a.get("paragraphs", []):
        out.append(f"<p>{e(para)}</p>")
    if f and f.get("enabled", True):
        out.append(f'<h2>{e(f.get("heading"))}</h2>')
        out += [f"<p>{e(x)}</p>" for x in f.get("paragraphs", [])]
    if ex.get("items"):
        out.append(f'<h2>{e(ex.get("eyebrow") or "Experience & education")}</h2><ul>')
        for it in ex["items"]:
            out.append(f'<li><strong>{e(it.get("title"))}</strong> – {e(it.get("org"))} ({e(it.get("when"))})</li>')
        out.append("</ul>")
    ac = d.get("academics", {})
    if ac.get("semesters"):
        out.append(f'<h2>{e(ac.get("eyebrow") or "Academic results")}</h2><ul>')
        out.append(f'<li><strong>{e(ac.get("degree"))}</strong> – {e(ac.get("university"))}, CGPA {e(ac.get("cgpa"))} / {e(ac.get("cgpa_scale"))}</li>')
        for it in ac.get("school", []):
            out.append(f'<li><strong>{e(it.get("full"))} ({e(it.get("exam"))}) {e(it.get("year"))}</strong> – {e(it.get("institution"))}, GPA {e(it.get("gpa"))} / 5.00</li>')
        out.append("</ul>")
    if pr.get("items"):
        out.append(f'<h2>{e(pr.get("eyebrow") or "Projects")}</h2>')
        for it in pr["items"]:
            out.append(f'<h3>{e(it.get("title"))}</h3><p>{e(it.get("kind"))}. {e(it.get("summary"))}</p>')
    if pb.get("items"):
        out.append(f'<h2>{e(pb.get("eyebrow") or "Research")}</h2><ul>')
        for it in pb["items"]:
            status = f' ({e(it.get("status"))})' if it.get("status") else ""
            out.append(f'<li><strong>{e(it.get("title"))}</strong> – {e(it.get("authors"))}. {e(it.get("venue"))}{status}</li>')
        out.append("</ul>")
    names = [clean(x.get("name")) for g in sk.get("groups", []) for x in g.get("items", [])]
    if names:
        out.append(f'<h2>Skills</h2><p>{html.escape(", ".join(names))}</p>')
    links = [(k.title(), p.get(k)) for k in ("linkedin", "github", "facebook") if p.get(k)]
    if links or p.get("email"):
        out.append("<h2>Contact</h2><ul>")
        if p.get("email"):
            out.append(f'<li><a href="mailto:{e(p["email"])}">{e(p["email"])}</a></li>')
        for label, url in links:
            out.append(f'<li><a href="{html.escape(url, quote=True)}" rel="me noopener">{label}</a></li>')
        out.append("</ul>")
    out.append("</div>")
    return "\n".join(out)


def build_ld(d):
    p, f = d.get("profile", {}), d.get("founder", {})
    skills = [clean(x.get("name")) for g in d.get("skills", {}).get("groups", []) for x in g.get("items", [])]
    same = [p[k] for k in ("linkedin", "github", "facebook") if p.get(k)]
    person = {
        "@type": "Person",
        "@id": SITE + "#person",
        "name": clean(p.get("name")),
        "url": SITE,
        "image": SITE + "assets/og-image.jpg",
        "jobTitle": "Civil Engineering Undergraduate",
        "description": clean(p.get("intro")),
        "alumniOf": {"@type": "CollegeOrUniversity", "name": "Rajshahi University of Engineering and Technology (RUET)"},
        "address": {"@type": "PostalAddress", "addressLocality": "Rajshahi", "addressCountry": "BD"},
        "knowsAbout": ["Civil engineering", "Structural design", "Water resources engineering", "Traffic engineering"] + skills,
        "sameAs": same,
    }
    graph = [
        {"@type": "WebSite", "@id": SITE + "#website", "url": SITE, "name": clean(p.get("name")) + " – Portfolio",
         "inLanguage": "en", "publisher": {"@id": SITE + "#person"}},
        person,
    ]
    if f and f.get("enabled", True):
        org = {"@type": "EducationalOrganization", "@id": SITE + "#kumar-math", "name": "Kumar Math",
               "slogan": clean(f.get("tagline")), "founder": {"@id": SITE + "#person"},
               "logo": absolute(f.get("logo")), "url": absolute(f.get("app_link")) or SITE + "#kumar-math"}
        graph.append({k: v for k, v in org.items() if v})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=1)
    ld = ld.replace("</", "<\\/")  # never allow a closing tag inside the script block
    return '<script type="application/ld+json">\n' + ld + "\n</script>"


def replace_block(text, name, content):
    pat = re.compile(r"(<!--%s:START-->)(.*?)(<!--%s:END-->)" % (name, name), re.S)
    if not pat.search(text):
        raise SystemExit(f"marker {name} not found in index.html")
    return pat.sub(lambda m: m.group(1) + "\n" + content + "\n" + m.group(3), text)


def main():
    d = json.loads((ROOT / "content" / "site.json").read_text(encoding="utf-8"))
    idx = ROOT / "index.html"
    text = idx.read_text(encoding="utf-8")
    new = replace_block(text, "LD", build_ld(d))
    new = replace_block(new, "STATIC", build_static(d))
    if new != text:
        idx.write_text(new, encoding="utf-8", newline="\n")
    today = datetime.date.today().isoformat()
    # keep entries for the other pages (sub-apps such as /vehicle-count/) that were added by hand
    sm = ROOT / "sitemap.xml"
    existing = re.findall(r"<url>.*?</url>", sm.read_text(encoding="utf-8"), re.S) if sm.exists() else []
    others = "".join(f"  {u}\n" for u in existing if f"<loc>{SITE}</loc>" not in u)
    sitemap = ('<?xml version="1.0" encoding="UTF-8"?>\n'
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
               f"  <url><loc>{SITE}</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n"
               f"{others}</urlset>\n")
    (ROOT / "sitemap.xml").write_text(sitemap, encoding="utf-8", newline="\n")
    print("SEO content built:", "index.html updated" if new != text else "index.html unchanged", "+ sitemap.xml")


if __name__ == "__main__":
    main()
