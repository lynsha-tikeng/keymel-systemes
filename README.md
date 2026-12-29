# Site web de Keymel Systems

Site vitrine en HTML, CSS et JavaScript simples. Il n'y a ni framework, ni base de données, ni outil à installer.
Pour le modifier, il suffit d'un éditeur de texte, par exemple [VS Code](https://code.visualstudio.com/) ou Notepad++.

---

## 1. Ce que contient le dossier

Le dossier `keymel-systems` contient ce README, le dossier `captures` (aperçus) et le dossier **`site`**.
Seul le dossier `site` doit être mis en ligne : ce README n'a pas à être publié.

Fichiers du dossier `site` :

| Fichier | Ce qu'il contient |
|---|---|
| `index.html` | Page d'accueil : titre, 4 pôles, diagnostic, déroulement, à propos (court), 3 conseils, contact |
| `audit-securite.html` | Pôle 1 : audit et sécurisation |
| `infrastructures.html` | Pôle 2 : infrastructures réseau et système (gestion de projet incluse) |
| `sites-web.html` | Pôle 3 : création de sites web |
| `services-informatiques.html` | Pôle 4 : maintenance et services informatiques |
| `a-propos.html` | Votre parcours complet |
| `contact.html` | Formulaire qui ouvre WhatsApp, numéro, e-mail, horaires |
| `confidentialite.html` | Page de confidentialité |
| `404.html` | Page affichée quand une adresse n'existe pas |
| `assets/css/style.css` | Couleurs, polices et mise en page (les couleurs sont en haut, dans `:root`) |
| `assets/js/main.js` | Le menu sur téléphone et le formulaire WhatsApp |
| `assets/img/` | Logos, photo, favicon, image de partage (`partage.jpg`) |
| `assets/fonts/` | Polices Sora et Inter (licence libre SIL OFL, fichiers `LICENSE-*.txt`) |
| `_headers` | Règles de sécurité lues par Cloudflare (ne pas renommer) |
| `sitemap.xml`, `robots.txt` | Pour Google |

## 2. Voir le site sur votre ordinateur

Ouvrez le dossier `site` et double-cliquez sur `index.html` : le site s'ouvre dans votre navigateur.

Les règles de sécurité du fichier `_headers` ne s'appliquent qu'une fois le site en ligne. C'est normal.

## 3. Modifier un texte

1. Ouvrez le fichier de la page dans votre éditeur (par exemple `sites-web.html`).
2. Cherchez la phrase à changer avec **Ctrl + F**.
3. Modifiez le texte **entre** les balises, sans toucher aux `<` `>` autour.
   Exemple : dans `<p>Votre ancien texte</p>`, ne changez que « Votre ancien texte ».
4. Enregistrez (**Ctrl + S**) et rechargez la page dans le navigateur (**F5**).

À savoir :

- **L'en-tête, le menu et le pied de page sont répétés dans chaque page.** Pour les changer partout,
  utilisez « Rechercher dans tous les fichiers » de VS Code (**Ctrl + Maj + H**), qui remplace un texte dans tous les fichiers d'un coup.
- **Numéro WhatsApp** : il apparaît dans toutes les pages (`237692806021`) et dans `assets/js/main.js`
  (ligne `NUMERO_WHATSAPP`). Remplacez-le partout avec Ctrl + Maj + H.
- **Messages WhatsApp préremplis** : ils sont dans les liens `https://wa.me/237692806021?text=...`.
  Les espaces y sont écrits `%20`. Le plus simple est de copier un lien existant et de ne changer que les mots.
- **Diagnostic gratuit** : si un jour il devient payant, cherchez « gratuit » dans tous les fichiers.
- **Photo** : remplacez `assets/img/lynsha-tikeng.jpg` par une autre photo carrée, en gardant le même nom.
  Une photo d'environ 480 × 480 pixels suffit. Supprimez la position GPS avant de la publier.
- **Photos d'illustration** : elles sont dans `assets/img/photos/`, en deux tailles (`nom-800.webp` pour le téléphone, `nom-1600.webp` pour l'ordinateur). Pour en changer une, remplacez les deux fichiers en gardant les mêmes noms. Elles viennent d'Unsplash (licence gratuite, usage commercial permis). Si vous changez une photo, mettez aussi à jour son auteur dans la section « Crédits photos » de `confidentialite.html`.
- **Les commentaires** `<!-- ... -->` sont invisibles sur le site. Ceux qui commencent par
  `À COMPLÉTER` signalent une information qui manque.
- **Espaces avant « ? » et « : »** : le code utilise `&nbsp;` (espace insécable) pour qu'un « ? » ne se retrouve pas seul en début de ligne. Vous pouvez écrire une espace normale, ça fonctionnera aussi.

## 4. Le site en ligne (Cloudflare, gratuit)

Le site est en ligne à l'adresse **https://www.keymel-systems.workers.dev**. Il est hébergé sur Cloudflare sous la forme d'un « Worker » (un projet de site statique).
Cette adresse est déjà écrite dans toutes les pages, dans `sitemap.xml` et dans `robots.txt`.

Pour publier une modification :

1. Sur [dash.cloudflare.com](https://dash.cloudflare.com), ouvrez **Workers & Pages**, puis votre projet.
2. Cliquez sur **New deployment** et glissez à nouveau **le dossier `site` entier** (celui qui contient `index.html` et `_headers`).
3. Ouvrez le site et vérifiez la modification. Si l'ancienne version s'affiche, rechargez avec Ctrl + F5.

Notes :

- Cloudflare change parfois les noms de ses menus. Le fichier `_headers` (sécurité) est bien lu par les Workers. Guide officiel : [Static Assets](https://developers.cloudflare.com/workers/static-assets/).
- Les adresses s'affichent sans `.html` en ligne (`/sites-web` au lieu de `/sites-web.html`). C'est normal, et les liens du site fonctionnent dans les deux cas.
- N'activez pas **Web Analytics** dans Cloudflare : le site annonce qu'il n'utilise aucun traceur.

### Vérifier la sécurité après la mise en ligne

- Ouvrez [securityheaders.com](https://securityheaders.com) et entrez l'adresse du site. Vous devriez obtenir une note A ou A+.
- Ouvrez le site, puis appuyez sur **F12** et allez dans l'onglet **Console** : il ne doit y avoir aucune erreur rouge.

## 5. Relier un nom de domaine (par exemple `keymel-systems.cm`)

Achetez d'abord le nom de domaine auprès d'un registraire (un vendeur de noms de domaine). Cloudflare en vend aussi, mais pas en `.cm`.

1. **Remplacez l'adresse actuelle** dans tout le site : avec Ctrl + Maj + H, remplacez
   `https://www.keymel-systems.workers.dev` par votre nouvelle adresse, par exemple `https://www.keymel-systems.cm`.
   Cela touche toutes les pages, `sitemap.xml` et `robots.txt`. Republiez ensuite le site (partie 4).
2. Dans Cloudflare, ouvrez votre projet, puis **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
3. Entrez votre domaine, par exemple `www.keymel-systems.cm`.
   Pour un Worker, le domaine doit être géré par Cloudflare : ajoutez-le d'abord à votre compte Cloudflare (**Add a domain**), puis copiez les deux « serveurs de noms » donnés par Cloudflare dans l'espace client du registraire.
4. Attendez la validation, en général de quelques minutes à quelques heures. Le certificat HTTPS est créé automatiquement.
5. Si le domaine est géré par Cloudflare, activez **SSL/TLS → Edge Certificates → Always Use HTTPS**. Désactivez aussi **Email Address Obfuscation** (menu *Scrape Shield*), qui ajouterait un script au site.

Guide officiel : [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

## 6. Après la mise en ligne (conseillé)

- Ajoutez le site à [Google Search Console](https://search.google.com/search-console) et envoyez l'adresse du `sitemap.xml`.
- Testez l'aperçu de partage en envoyant le lien à vous-même sur WhatsApp : le logo et le titre doivent s'afficher.
- Créez une fiche **Google Business Profile** de type « zone desservie », sans afficher d'adresse personnelle.
