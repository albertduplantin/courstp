# Site de Cours de Maintenance Industrielle

Ce site web permet d'héberger vos cours et travaux pratiques en maintenance industrielle de manière gratuite via GitHub Pages.

## Fonctionnalités

- **Cours avec vidéos YouTube** : Intégrez facilement des vidéos tutoriels
- **Contenu textuel** : Ajoutez des descriptions détaillées
- **Liens Google Drive** : Partagez des fichiers PDF, documents, etc.
- **Navigation simple** : Page d'accueil et liste complète des cours
- **Responsive** : Fonctionne sur ordinateur et mobile

## Comment ajouter un nouveau cours

1. Ouvrez le fichier `courses-data.js`
2. Copiez-collez ce modèle à la fin du tableau `courses` :

```javascript
{
    id: 4, // Incrémentez l'ID (dernier ID + 1)
    title: "Titre de votre cours",
    description: "Description courte du cours",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID", // Remplacez VIDEO_ID par l'ID de votre vidéo YouTube
    links: [
        { name: "Nom du fichier 1", url: "https://drive.google.com/file/d/ID/view" },
        { name: "Nom du fichier 2", url: "https://drive.google.com/file/d/ID/view" }
    ]
}
```

3. Sauvegardez et poussez sur GitHub - le cours apparaîtra automatiquement !

## Déploiement sur GitHub Pages

1. Créez un repository GitHub avec ce projet
2. Allez dans Settings > Pages
3. Sélectionnez "Deploy from a branch"
4. Choisissez la branche main et le dossier root
5. Sauvegardez - votre site sera accessible à https://votre-nom.github.io/nom-du-repo/

## Comment obtenir l'ID d'une vidéo YouTube

Pour une URL comme `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, l'ID est `dQw4w9WgXcQ`.

L'URL d'intégration sera : `https://www.youtube.com/embed/dQw4w9WgXcQ`

## Comment partager des fichiers Google Drive

1. Cliquez droit sur le fichier > Obtenir le lien
2. Changez les permissions en "Tout le monde avec le lien peut consulter"
3. Copiez le lien - il ressemblera à `https://drive.google.com/file/d/ID/view`

## Support

Pour toute question, consultez la documentation ou créez une issue sur GitHub.