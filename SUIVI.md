# Suivi des tâches — Portfolio Henintsoa Jessy

Règle : un fichier markdown est créé avant chaque tâche, puis coché quand elle est finie.

## Terminé

- [x] **CV replica editable + PDF** — `CV/cv-editable.html` (memme design que le CV original : sidebar sombre, photo ronde, timeline jaune, jaunes competences) + `CV/(NIRINA HENINTSOA JESSY)-replica.pdf` exporte via Edge headless. Re-export : `msedge --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="CV.pdf" "file:///.../cv-editable.html"`. Contenu modifiable directement dans le HTML. Commit `64be537`. **Correctif `b106082`** : barre noire verticale pleine hauteur dans la colonne blanche (avec rectangles jaunes en tete de section), ligne grise verticale dans la sidebar, points jaunes sur chaque ligne d'info, espacements aérés (bandeau plus haut, photo 46mm, sections espacees), verifie en une page sans chevauchement. **Alignement `a8d5d4a`** : points jaunes + rectangles de section centres exactement sur la ligne verticale claire de la sidebar (aucun espace), ligne éclarcie en #bbb.

- [x] **Frise « Derriere les images » recalée sur le CV** — dates/titres/descriptions : 2015 PREMIER DESIGN (Graphiste Formabilis, Instagram) → 2023 IT UNIVERSITY (licence graphisme & design web, « je bosse a l'IT University » : UI/UX, identites visuelles, sites responsives) → 2025 FREELANCE (monteur video freelance depuis aout 2025, la science du cyclisme + pubs + clips) → 2026 AUJOURD'HUI (garde). Pas de bac. Source : CV/(NIRINA HENINTSOA JESSY).pdf. Commit `cc366ee`, verifie en live.

- [x] **Long : cycliste 1er + faceless 3e ; spots 2e/3e motion ; categories Reseaux sociaux + Youtube** — ordre grille : Cyclistes, VSL Perf, Epaules 3D, VSL Diane. Dans Long : cycliste 1er, faceless 3e. DFS + voiture = 2e/3e du filtre Motion (filtre « spot motion »). Carte « Reseaux sociaux » (EVA, micro-trottoir, SoShiny, cheveux) en plus de Court (« court social »). Categorie « Youtube » (cycliste + epaules 3D) avant « Clip musique ». Boutons finaux : Tous / Long / Court / VSL / Faceless / Spot Publicitaire / Motion design / Ads / Reseaux sociaux / Youtube / Clip musique. Commit `30e7fee`, verifie en live.

- [x] **Ordre cartes + categories Faceless / Spot Publicitaire / Clip musique** — ordre : 9 Erreurs Cyclistes (1er, sans filtre), VSL Perf Impact (2e), VSL Diane AI (3e), Epaules 3D (4e, filtre « faceless »). DFS + Location voiture → categorie « Spot Publicitaire » (filtre spot). Manantena → filtre « clip » seul. Boutons : Tous / Long / Court / VSL / Faceless / Spot Publicitaire / Motion design / Ads / Clip musique. Long = les 2 VSL uniquement (ads/Honaka/Cyclistes exclus). Commit `1774041`, verifie en live.

- [x] **Filtres par ratio + categorie VSL + ordre motion** — verifie via canonical YouTube : 7 shorts (KZ60, YELA8, 40C2, csV3, -IbB, o6mH, eJgB) en « court », 7 en 16:9 (T07B, B692, wn5d, spYq, bqBq, qQZb, QzkI) en « long ». Filtres multiples par carte (data-cat espace-separe, JS par inclusion). Boutons : Tous / Long / Court / VSL / Motion design / Ads (UGC supprime). VSL = categorie propre (Perf Impact, Diane AI). Motion : Motivation → DFS (milieu) → Location voiture (3e). Cache v=7. Commit `dca9641`, verifie en live.

- [x] **5 nouveaux liens + regroupement par categorie** — cartes ajoutees : Ads Facebook TERRAIA (`-IbBEc14zR0`), ADS Honaka Cosmetics (`o6mHZ4lVugk`), Reel SoShiny (`eJgBIElUomc`), Motion design Location Voiture (`qQZbYoGb9WM`), VSL Diane AI (`QzkIkCzcuxE`). Grille regroupee par categorie (Ads → Long → Motion → Reseaux sociaux → Clip), « BAXTER Ofisialy » supprime de tous les infos, badge Axon → « Faceless Youtube » (filtre long conserve), carte Cheveux reclassee Reel Instagram (resaux sociaux), DFS → « Motion design CTA ». Commit `edf680e`, verifie en live.

- [x] **Filtres vidéos + integration 6 liens YT** — cartes sans lien supprimees, 6 nouvelles videos (T07BocIzbpE, B692t330zKU, KZ60WdVDBNc, YELA8J6fipI, 40C2pIdbZ9s, csV3lhTnxQE), boutons de filtre en haut (Tous / Long / Court / Motion design / Ads / UGC), clip Manantena en derniere carte. Commit `e801950`.

- [x] **Vidéo Vélo ajoutée** — carte « 9 Erreurs Cyclistes Débutants » (La Science du Cyclisme, ID `wn5ddp7u7OU`) avec vignette et modale. Cache-busting `?v=5`. Poussé
- [x] **Vidéo Motion design ajoutée** — carte « Motion Design ( DFS ) » (BAXTER Ofisialy, ID `spYqHkKZIEg`) avec vignette et modale. Cache-busting `?v=4`. Poussé
- [x] **Mobile hero épuré** — photo + badge « Disponible pour de nouveaux projets » + titre « Monteur vidéo freelance à Madagascar » seulement ; tag Showreel, pill Disponible-Freelance, paragraphe, stats et boutons cachés en mobile. Cache-busting `?v=3`. Poussé
- [x] **404 au clic sur la carte clip** — cause : ancien `main.js` en cache ouvrait un onglet sur l'ID brut → `henintsoajessy.github.io/bqBqaO-5fI4` → 404. Corrigé par cache-busting `?v=2` sur css et js. Poussé — `ef40330`
- [x] **Lien clip fonctionnel sur le portfolio** — modale vidéo intégrée + vignette YouTube `bqBqaO-5fI4` (Baxter ft Nanou — Manantena). Lien et vignette vérifiés (HTTP 200). Poussé — `34227bc`
- [x] Formulaire de contact FormSubmit (champs nommés) — `b41e663`
- [x] Hero mobile : photo en premier, badge compact, CTA pleine largeur — `84209b2`
- [x] CV compressé 55 Mo → 8,6 Mo sans perte visible — `90ef033`
- [x] Mobile : logo et bouton « Démarrer un projet » agrandis, CTA réespacés — `2cb2f20`
- [x] Mobile : `.wrap` padding `12px 22px` — `f27d3aa`