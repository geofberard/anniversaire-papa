# Chasse au trésor d'anniversaire

Une petite application React, TypeScript et Material UI pour les 70 ans de Papa. Le parcours affiche les questions dans l'ordre puis présente les deux cadeaux possibles : un retour à Times Square lors d'un nouveau voyage à New York, ou un repas aux Grands Buffets de Narbonne accompagné d'une imprimante 3D.

## Démarrer en local

Avec Node.js 24 et npm :

```bash
cd web
npm ci
npm run dev
```

Ouvrir <http://localhost:5173>. Pour lancer les vérifications : `npm run check` dans `web/`.

Avec Docker, depuis la racine du projet :

```bash
docker compose -f infra/local/docker/docker-compose.yml up
```

La même adresse est utilisée. Le port peut être changé avec `WEB_PORT=5174 docker compose -f infra/local/docker/docker-compose.yml up`.

En développement local, le bandeau de débogage apparaît lorsque la souris atteint le bord supérieur de l'écran. Il est fixe, par-dessus la page, et permet d'ouvrir directement l'accueil, chaque question ou la page des cadeaux ; le numéro choisi est enregistré comme la progression normale dans le navigateur. Ce bandeau n'est pas inclus dans le site construit pour GitHub Pages.

Après avoir ajouté un nouveau fichier dans `web/public/images/` pendant que Docker tourne déjà, redémarrer le service web avec `docker compose -f infra/local/docker/docker-compose.yml restart web` pour que Vite serve le nouveau fichier.

## Préparer les questions à deux

Éditer [`web/src/quiz/questions.json`](web/src/quiz/questions.json). Le tableau `questions` détermine l'ordre des pages ; ajouter, supprimer ou réordonner ses objets suffit à modifier le nombre d'étapes. Chaque objet contient :

```json
{
  "id": "souvenir-unique",
  "text": "Quel endroit cherchons-nous ?",
  "images": ["images/souvenir.jpg"],
  "answers": ["réponse principale", "autre formulation acceptée"]
}
```

- `id` : identifiant unique et stable pour la question.
- `text` : texte affiché. Laisser une chaîne vide pour une énigme composée uniquement d'images.
- `images` : zéro, une ou plusieurs images. Copier les fichiers dans `web/public/images/` et indiquer des chemins relatifs comme `images/souvenir.jpg` ; ne pas commencer par `/` pour que les images fonctionnent aussi sur GitHub Pages. Une URL `https://` fonctionne également pour une démonstration ; l'image dépend alors du site qui l'héberge.
- `presentation` (facultatif) : `"filmstrip"` affiche plusieurs captures dans l'ordre, l'une sous l'autre, en masquant les bandes noires de captures de film.
- `presentation: "contain"` affiche entièrement une image sans la recadrer ni l'agrandir au-delà de sa taille d'origine.
- `answers` : une ou plusieurs formulations qui doivent être acceptées. Mettre la forme la plus naturelle en premier.

Le fichier doit rester du JSON valide : pour conserver des notes personnelles, utiliser un champ `_notes` à la racine du fichier plutôt que des lignes de commentaire après `}`.

Le contrôle des réponses ignore la casse, les accents et une partie des différences de ponctuation ou d'espacement. Il tolère aussi de petites erreurs de frappe selon la longueur de la réponse. Pour les citations ou références qui peuvent s'écrire de plusieurs façons, ajouter explicitement les variantes probables dans `answers` reste la méthode la plus fiable. Tester chaque réponse souhaitée et quelques réponses incorrectes avant de publier.

## Modifier les cadeaux à deux

Éditer [`web/src/gifts.json`](web/src/gifts.json) pour changer les deux options affichées après les questions. Chaque entrée du tableau `gifts` correspond à une carte, dans l'ordre d'affichage :

```json
{
  "id": "narbonne-3d",
  "title": "Narbonne & création",
  "description": "Un repas aux Grands Buffets de Narbonne, puis une imprimante 3D.",
  "icons": ["restaurant", "creation3d"],
  "buttonLabel": "Je choisis Narbonne & 3D",
  "selectedButtonLabel": "Mon choix : Narbonne & 3D",
  "trackingLabel": "Les Grands Buffets de Narbonne et imprimante 3D"
}
```

Les textes de la carte, des boutons et du suivi des choix sont indépendants : modifier chaque libellé concerné. `id` identifie le choix enregistré dans le navigateur ; le conserver si l'option reste la même. Les icônes disponibles sont `flight`, `restaurant` et `creation3d`. Garder des `id` distincts pour les deux cartes. Une fois les JSON modifiés, lancer `npm run check` dans `web/` avant de publier.

Le parcours commence par une énigme sur les neuf cases centrales des blocs 3 × 3 d'un sudoku résolu. Sa réponse `123456789` est provisoire : remplacer cette valeur dans le tableau `answers` de la première question par la suite réelle des neuf chiffres, lue de gauche à droite et de haut en bas. Viennent ensuite les 70 ans, plusieurs souvenirs de films, puis l'annonce du voyage à New York la veille du départ. Les questions peuvent être réécrites ou réordonnées avec ton frère. L'image de cette étape est une vue retouchée depuis le pont Mirabeau stockée dans `web/public/images/` : photo originale de Daniel Vorndran (DXR), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Front_de_Seine_as_seen_from_Pont_Mirabeau,_April_2014.jpg), sous [licence CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) ; cadrage resserré et statue agrandie pour le site.

Les questions et réponses sont livrées dans le JavaScript du site : quelqu'un qui inspecte les fichiers de la page peut les voir. Ce parcours est un jeu, pas un mécanisme de sécurité. Le contenu publié sur GitHub Pages est également accessible aux personnes qui possèdent le lien ; éviter les informations privées que vous ne voulez pas diffuser.

La progression et le choix final sont conservés dans le navigateur utilisé. Chaque clic sur un cadeau est également transmis au Sheet, si la connexion le permet.

Les photos des deux questions sur la Normandie proviennent de Wikimedia Commons : le [Mont-Saint-Michel](https://commons.wikimedia.org/wiki/File:Mont_Saint-Michel-_Vue_panoramique.jpg) par Fjaubert et le [Vieux Bassin d’Honfleur](https://commons.wikimedia.org/wiki/File:FR-Honfleur-vieux-bassin-1.jpg) par Balou46. Elles ont été réduites pour le site et sont sous [licence CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

La photo de [Times Square](https://commons.wikimedia.org/wiki/File:Times_Square_at_night_2014.jpg) est d’Andrés Nieto Porras, sous [licence CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) ; elle a été réduite pour le site.

## Suivre les tentatives

À chaque clic sur « Vérifier ma réponse », le site envoie à la web app Apps Script configurée dans [`web/src/telemetry/recordAttempt.ts`](web/src/telemetry/recordAttempt.ts) : un identifiant de session conservé dans le navigateur, le numéro d'étape, l'ID de la question, la saisie et le résultat de la vérification. La réponse reste enregistrée telle qu'elle a été saisie. Une erreur réseau ne bloque pas la chasse ; l'envoi est au mieux et le navigateur ne peut pas confirmer l'écriture dans le Sheet.

Le suivi est désactivé avec le serveur de développement (`npm run dev` et Docker Compose) ainsi que sur `localhost`, `127.0.0.1` et `::1`, même pour un aperçu du build. Il reste actif sur le site publié.

Chaque clic sur un cadeau crée aussi une ligne : étape après la dernière question, ID `choix-cadeau`, intitulé du cadeau dans la réponse. La colonne « Acceptée » contient alors « Oui » pour rester compatible avec le script du Sheet. Si le choix change, la dernière ligne `choix-cadeau` de cette session indique le choix le plus récent.

L'URL de la web app est visible dans le site publié : une personne qui la connaît peut envoyer de fausses lignes. Garder le Sheet privé et éviter de traiter ce suivi comme une preuve d'identité. Le 26 décembre, une ligne de vérification marquée `TEST TECHNIQUE CODEX - a supprimer` a été envoyée ; elle peut être retirée du Sheet après contrôle.

## Publier sur GitHub Pages

1. Créer un dépôt GitHub pour ce dossier et pousser la branche `main`.
2. Dans **Settings → Pages → Build and deployment**, choisir **GitHub Actions** comme source.
3. Le workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) vérifie les pull requests et déploie chaque changement de `main`. Il peut aussi être lancé depuis l'onglet **Actions**.
4. Récupérer l'adresse publiée dans le résultat du job `deploy`.

Le site est purement statique : aucun serveur ni secret de déploiement n'est nécessaire. Le build Vite utilise une base relative pour fonctionner sous l'adresse `https://<compte>.github.io/<dépôt>/`.
