# Régénère index.html après modification de content/textes.json : python build.py
import json,re,html
T=json.load(open('content/textes.json',encoding='utf-8'))
e=html.escape
def projet(p):
    v=f' data-video="{e(p["video"])}" tabindex="0"' if p['video'] else ''
    play='<div class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>' if v else ''
    return f'<article class="reel {p["format"]} reveal"{v}><span class="cat">{e(p["cat"])}</span><div class="thumb {p["fond"]}">{play}</div><div class="meta"><h3>{e(p["titre"])}</h3><small>{e(p["infos"])}</small></div></article>'
V=dict(T,projets=''.join(map(projet,T['projets'])),faq=''.join(f'<details><summary>{e(q)}</summary><p>{e(r)}</p></details>' for q,r in T['faq']),
 jsonld=json.dumps({"@context":"https://schema.org","@type":"ProfessionalService","name":"Henintsoa Jessy, monteur vidéo","description":T['seo_description'],"url":T['url'],"email":T['email'],"address":{"@type":"PostalAddress","addressLocality":"Antananarivo","addressCountry":"MG"}},ensure_ascii=False))
page=open('src/template.html',encoding='utf-8').read()
page=re.sub(r'\{\{(\w+)\}\}',lambda m:V[m[1]],page)
open('index.html','w',encoding='utf-8').write(page)
