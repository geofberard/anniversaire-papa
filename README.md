# Chasse au trésor d'anniversaire

Une petite application React, TypeScript et Material UI pour les 70 ans de Papa. Le parcours affiche les questions dans l'ordre puis présente les deux cadeaux possibles : un retour à Times Square lors d'un nouveau voyage à New York, ou un repas au Grand Buffet de Bayonne accompagné d'une imprimante 3D.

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
- `text` : texte affiché.
- `images` : zéro, une ou plusieurs images. Copier les fichiers dans `web/public/images/` et indiquer des chemins relatifs comme `images/souvenir.jpg` ; ne pas commencer par `/` pour que les images fonctionnent aussi sur GitHub Pages.
- `answers` : une ou plusieurs formulations qui doivent être acceptées. Mettre la forme la plus naturelle en premier.

Le contrôle des réponses ignore la casse, les accents et une partie des différences de ponctuation ou d'espacement. Il tolère aussi de petites erreurs de frappe selon la longueur de la réponse. Pour les citations ou références qui peuvent s'écrire de plusieurs façons, ajouter explicitement les variantes probables dans `answers` reste la méthode la plus fiable. Tester chaque réponse souhaitée et quelques réponses incorrectes avant de publier.

Les questions et réponses sont livrées dans le JavaScript du site : quelqu'un qui inspecte les fichiers de la page peut les voir. Ce parcours est un jeu, pas un mécanisme de sécurité. Le contenu publié sur GitHub Pages est également accessible aux personnes qui possèdent le lien ; éviter les informations privées que vous ne voulez pas diffuser.

La progression et le choix final sont conservés dans le navigateur utilisé. Chaque clic sur un cadeau est également transmis au Sheet, si la connexion le permet.

## Suivre les tentatives

À chaque clic sur « Vérifier ma réponse », le site envoie à la web app Apps Script configurée dans [`web/src/telemetry/recordAttempt.ts`](web/src/telemetry/recordAttempt.ts) : un identifiant de session conservé dans le navigateur, le numéro d'étape, l'ID de la question, la saisie et le résultat de la vérification. La réponse reste enregistrée telle qu'elle a été saisie. Une erreur réseau ne bloque pas la chasse ; l'envoi est au mieux et le navigateur ne peut pas confirmer l'écriture dans le Sheet.

Chaque clic sur un cadeau crée aussi une ligne : étape après la dernière question, ID `choix-cadeau`, intitulé du cadeau dans la réponse. La colonne « Acceptée » contient alors « Oui » pour rester compatible avec le script du Sheet. Si le choix change, la dernière ligne `choix-cadeau` de cette session indique le choix le plus récent.

L'URL de la web app est visible dans le site publié : une personne qui la connaît peut envoyer de fausses lignes. Garder le Sheet privé et éviter de traiter ce suivi comme une preuve d'identité. Le 26 décembre, une ligne de vérification marquée `TEST TECHNIQUE CODEX - a supprimer` a été envoyée ; elle peut être retirée du Sheet après contrôle.

## Publier sur GitHub Pages

1. Créer un dépôt GitHub pour ce dossier et pousser la branche `main`.
2. Dans **Settings → Pages → Build and deployment**, choisir **GitHub Actions** comme source.
3. Le workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) vérifie les pull requests et déploie chaque changement de `main`. Il peut aussi être lancé depuis l'onglet **Actions**.
4. Récupérer l'adresse publiée dans le résultat du job `deploy`.

Le site est purement statique : aucun serveur ni secret de déploiement n'est nécessaire. Le build Vite utilise une base relative pour fonctionner sous l'adresse `https://<compte>.github.io/<dépôt>/`.
