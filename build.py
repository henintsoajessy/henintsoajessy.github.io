# Régénère index.html après modification de content/textes.json : python build.py
import json,re,html
T=json.load(open('content/textes.json',encoding='utf-8'))
e=html.escape
def projet(p):
    v=f' data-video="{e(p["video"])}" data-cat="{e(p.get("filtre",""))}" tabindex="0" role="button" aria-label="Lire {e(p["titre"])}"' if p['video'] else ''
    thumb=f'<img class="thumb-img" src="https://i.ytimg.com/vi/{e(p["video"])}/hqdefault.jpg" alt="{e(p["titre"])}" loading="lazy">' if p['video'] else ''
    return f'<article class="reel {p["format"]} reveal"{v}><span class="cat">{e(p["cat"])}</span><div class="thumb {p["fond"]}">{thumb}</div><div class="meta"><h3>{e(p["titre"])}</h3><small>{e(p["infos"])}</small></div></article>'
V=dict(T,projets=''.join(map(projet,T['projets'])),faq=''.join(f'<details><summary>{e(q)}</summary><p>{e(r)}</p></details>' for q,r in T['faq']),
 jsonld=json.dumps({"@context":"https://schema.org","@type":"ProfessionalService","name":"Henintsoa Jessy, monteur vidéo","description":T['seo_description'],"url":T['url'],"email":T['email'],"address":{"@type":"PostalAddress","addressLocality":"Antananarivo","addressCountry":"MG"}},ensure_ascii=False))
page=open('src/template.html',encoding='utf-8').read()
page=re.sub(r'\{\{(\w+)\}\}',lambda m:V[m[1]],page)
open('index.html','w',encoding='utf-8').write(page)
