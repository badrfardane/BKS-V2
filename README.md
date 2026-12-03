# Bank Assafa — site institutionnel (V2)

**Concept : « Héritage marocain. Vision nouvelle. »**
Nouveau site de Bank Assafa, la banque participative 100 % marocaine. Il est épuré, sur fond blanc, et décliné en trois langues : français, arabe (avec une vraie mise en page de droite à gauche) et anglais.
Le code est en HTML, CSS et JavaScript natifs, sans framework ni dépendance JavaScript.

## Lancer le site en local

```bash
python3 -m http.server 8080
```

Ouvrir ensuite http://localhost:8080. Un serveur HTTP est nécessaire, car la vidéo et les icônes se chargent par URL relative.

## Arborescence

```
index.html                    Accueil : vidéo, solutions, simulateur, Assafa Mobile, engagement, agences, actualités
financement-immobilier.html   Page produit Assafa Sakane : offres, simulateur, étapes, FAQ, demande en ligne
partials/                     Composants partagés (source unique)
  header.html                 En-tête : logo toujours centré, navigation, langues, espace client, menu mobile
  footer.html                 Pied de page : contacts, stores, réseaux sociaux, liens institutionnels et légaux
  dialogs.html                Devenir client, Espace client (AssafaNet), Demande de financement, Rendez-vous
  sprite.svg                  Icônes
tools/build.py                Injecte les partials dans chaque page (entre les marqueurs <!-- x:start/end -->)
assets/css/                   tokens (couleurs, typo) · base · components · sections
assets/js/
  i18n.js                     Traductions AR/EN, pluriels CLDR, formats de nombres, bascule RTL
  data.js                     Paramètres du simulateur, 40 agences, contour du Royaume
  ui.js                       Header, menu, dialogues, onglets, commandes de la vidéo
  forms.js                    Validation accessible et envoi vers l'API
  simulator.js                Simulateur Mourabaha (immobilier / automobile)
  agencies.js                 Carte des agences (avec encart Casablanca – Rabat), recherche, géolocalisation
  app.js                      Point d'entrée
assets/img/brand/             Logos vectoriels (issus des PDF officiels) : en-tête (emblème au centre),
                              version empilée (pied de page), emblème seul
assets/img/photos/            Photographies de Bank Assafa (WebP, plusieurs tailles)
assets/media/                 Film « Assafa Showroom » (MP4 H.264) et son affiche
```

Après toute modification d'un fichier de `partials/`, régénérer les pages :

```bash
python3 tools/build.py
```

## Identité visuelle

| Rôle | Valeur |
|---|---|
| Fond | Blanc `#FFFFFF`, partout |
| Vert Assafa (logo, aplats, icônes) | `#009B7B` |
| Vert texte et boutons (contraste AA sur blanc) | `#00785F` |
| Texte | Anthracite `#1E2427` |
| Filets | `#E6EAE9` |

- **Typographie** : Cormorant Garamond pour les titres, Manrope pour le texte. En arabe : Noto Naskh Arabic et IBM Plex Sans Arabic.
- **Signature** : l'arc, discret, sur le cadre de la vidéo, les photos et les étapes. L'emblème koufique sert aussi de favicon.
- **Photos** : uniquement des visuels de Bank Assafa (site bankassafa.com, film publicitaire), recadrés et optimisés.
  La section « Notre engagement » montre le siège de la banque. Photo fournie par Bank Assafa (`assets/img/photos/siege-bank-assafa-630.webp`, 630 px de large). Une version en plus haute définition la rendra plus nette sur les écrans Retina.

## Contenus et finance participative

- **Aucun taux n'est affiché.** Le vocabulaire est celui de la finance participative : Mourabaha, Moudaraba, Takaful, marge bénéficiaire, redevances.
- Les textes produits reprennent ceux de bankassafa.com : Assafa Hissab, Sakane, Sayarat, Binaa, Akar Mihani, Tajhiz Mihani, dépôt d'investissement, cartes Al Oude et Al Anbar, Takaful. Les intitulés arabes sont les intitulés officiels.
- **Actualités** : SIB 2026, EVS 2026 et lancement Takaful (février 2024), avec un lien vers chaque article de bankassafa.com.
- **Liens** : les pages non refaites (légal, Comité de la Charia, états financiers, fiche tarifaire, Zakat…) pointent vers bankassafa.com.

### ⚠ Paramètres à valider avant la mise en ligne

- **Balise `noindex`** : les deux pages contiennent `<meta name="robots" content="noindex, nofollow">` pour que l'aperçu GitHub Pages ne soit pas indexé. **À retirer avant la mise en production.**

Dans `assets/js/data.js` :

- `A.SIM.home.margin` et `A.SIM.auto.margin` : marge bénéficiaire annuelle de référence servant **uniquement** à estimer les redevances. Elle n'est jamais affichée. Valeurs de démonstration : 5,5 % et 7 %.
- Les bornes des simulateurs : durées de 5 à 25 ans en immobilier et de 1 à 5 ans en automobile, apport maximal, seuil d'endettement de 40 %.
- Trois agences sont absentes de la carte Google « Bank Assafa - Agences » et ont été placées d'après leur adresse : Safi, Marrakech Guéliz et Salé Al Jadida (`approx: true`). Pour elles, le bouton Waze lance une recherche par adresse simplifiée (table `NAV` dans `assets/js/agencies.js`).
- Inversement, quatre agences présentes sur cette carte Google ne figurent pas dans la liste officielle et n'ont pas été reprises : Bourgogne, Driss Harti, Takadoum et Salé El Karia.

## Conversion

- **Simulateur Mourabaha** : redevance mensuelle, nombre de redevances, montant financé, total, part des revenus consacrée aux redevances (engagements en cours compris). Il préremplit la demande de financement.
- **Formulaires** : demande de financement (dialogue et page produit), rendez-vous (40 agences groupées par ville, jours ouvrés), rappel conseiller, newsletter. Ils reprennent la mention CNDP (autorisation A-GC-315/2020).
- **Agences** : chaque agence de la liste affiche ses téléphones (cliquables) et trois boutons. « Google Maps » lance l'itinéraire à partir de l'adresse de l'agence. « Waze » le lance à partir de sa position GPS sur la carte officielle. « Rendez-vous » ouvre le formulaire avec l'agence présélectionnée.
- **Devenir client** : ouverture de compte à distance avec Assafa Mobile en 4 étapes, avec liens vers l'App Store et Google Play.
- **Espace client** : AssafaNet et Assafa Mobile. Le site ne demande aucun identifiant.
- **Contact** : 6066 et 05 29 04 04 44, cliquables, dans l'en-tête, le menu mobile, la section professionnels et le pied de page.

### Brancher le back-office

Sans configuration, les envois sont simulés et la confirmation l'indique (« Mode démonstration »). Pour les envoyer vers une API :

```html
<script>
  window.ASSAFA_CONFIG = { endpoints: {
    lead: "/api/leads", rdv: "/api/rendez-vous", callback: "/api/rappel", newsletter: "/api/newsletter"
  } };
</script>
```

Chaque envoi est un `POST` JSON contenant `type`, `lang`, `page`, `sentAt` et les champs du formulaire. La réponse peut renvoyer `{ "reference": "..." }`.

## Accessibilité (WCAG 2.2 AA)

- Lien d'évitement, landmarks, titres hiérarchisés, `lang` et `dir` mis à jour à chaque changement de langue.
- Vidéo en lecture automatique sans son, avec boutons pause et son. Elle ne démarre pas si l'utilisateur a demandé à réduire les animations.
- Dialogues natifs `<dialog>`, onglets au clavier (inversés en RTL), erreurs de formulaire reliées aux champs et annoncées.
- Contrastes AA, cibles d'au moins 44 px.

## Multilingue

- Le français est la source, lue dans le HTML, donc indexable sans JavaScript. L'arabe et l'anglais sont dans `assets/js/i18n.js`. La langue se choisit avec `?lang=ar|en|fr`.
- La mise en page utilise des propriétés logiques, donc le RTL ne demande aucune feuille de style dédiée. Les pluriels arabes suivent les règles CLDR.
- En production, pour le référencement arabe et anglais, il faudra prérendre une URL par langue (`/ar/`, `/en/`). Les balises `hreflang` sont déjà en place.

## Performance

- Aucune dépendance JavaScript, scripts en `defer`.
- Photos en WebP avec `srcset` et chargement différé. Film de 1,4 Mo avec affiche WebP préchargée.
- Polices Google avec `display=swap`.
