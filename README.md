# Tool Management - Application Angular

Application de gestion d'outils IA développée avec Angular 17 et connectée à un backend Spring Boot.

## 🚀 Fonctionnalités

- **Liste des outils** : Affichage paginé de tous les outils IA avec filtrage par catégorie et statut
- **Ajout d'outils** : Formulaire complet pour créer de nouveaux outils avec validation
- **Modification d'outils** : Édition des outils existants avec mise à jour partielle
- **Suppression d'outils** : Suppression sécurisée avec confirmation
- **Interface moderne** : Design responsive avec PrimeNG et CSS personnalisé
- **Gestion des erreurs** : Gestion robuste des erreurs et états de chargement

## 🛠️ Technologies utilisées

- **Frontend** : Angular 17, TypeScript, CSS3
- **UI Components** : PrimeNG, PrimeIcons
- **HTTP Client** : Angular HttpClient avec intercepteurs
- **Forms** : Reactive Forms avec validation
- **Routing** : Angular Router avec lazy loading

## 📋 Prérequis

- Node.js 18+ et npm
- Angular CLI 17+
- Backend Spring Boot en cours d'exécution sur le port 8080

## 🔧 Installation et démarrage

### 1. Installer les dépendances
```bash
npm install
```

### 2. Démarrer le serveur de développement
```bash
npm start
```

L'application sera accessible sur `http://localhost:4200`

### 3. Build de production
```bash
npm run build
```

## 🌐 Configuration

### Variables d'environnement
- **Développement** : `src/environments/environment.ts` - API sur `http://localhost:8080`
- **Production** : `src/environments/environment.prod.ts` - API relative `/api`

### Proxy de développement
Le fichier `proxy.conf.json` est configuré pour rediriger les appels `/api` vers `http://localhost:8080` en développement.

## 📱 Structure de l'application

```
src/
├── app/
│   ├── models/           # Interfaces et enums TypeScript
│   ├── services/         # Services Angular (ToolService)
│   ├── list/            # Composants de liste et formulaire
│   └── tool-managment/  # Module de gestion des outils
├── environments/         # Configuration des environnements
└── assets/              # Ressources statiques
```

## 🔌 API Backend

L'application communique avec un backend Spring Boot via les endpoints suivants :

- `GET /api/tools` - Liste paginée des outils
- `GET /api/tools/{id}` - Détails d'un outil
- `POST /api/tools` - Création d'un outil
- `PUT /api/tools/{id}` - Mise à jour complète
- `PATCH /api/tools/{id}` - Mise à jour partielle
- `DELETE /api/tools/{id}` - Suppression d'un outil

## 📊 Modèle de données

### Tool
```typescript
interface Tool {
  id?: number;
  name: string;
  description?: string;
  category: ToolCategory;
  outputType: ToolOutput;
  status: ToolStatus;
  prompt: string;
  promptVersion?: string;
  htmlForm?: string;
  iconPath?: string;
  aiModelId: number;
  aiModelName?: string;
  createdDate?: Date;
  lastModifiedDate?: Date;
}
```

### Enums
- **ToolCategory** : TEXT_GENERATION, IMAGE_GENERATION, CODE_GENERATION, etc.
- **ToolOutput** : TEXT, IMAGE, JSON, HTML, MARKDOWN, etc.
- **ToolStatus** : ACTIVE, INACTIVE, DRAFT, ARCHIVED

## 🎨 Interface utilisateur

- Design responsive avec CSS Grid et Flexbox
- Composants PrimeNG pour une interface moderne
- Validation des formulaires en temps réel
- Gestion des états de chargement et d'erreur
- Pagination pour les grandes listes

## 🚨 Dépannage

### Problèmes CORS
Si vous rencontrez des erreurs CORS, vérifiez que :
1. Le backend Spring Boot est en cours d'exécution
2. Le proxy de développement est configuré (`proxy.conf.json`)
3. L'URL de l'API est correcte dans `environment.ts`

### Erreurs de build
```bash
# Nettoyer le cache
npm cache clean --force

# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
```

## 📝 Développement

### Ajouter un nouveau champ
1. Mettre à jour l'interface `Tool` dans `models/tool.model.ts`
2. Ajouter le champ dans le formulaire `add-edit.component.ts`
3. Mettre à jour le template HTML
4. Ajouter la validation si nécessaire

### Ajouter une nouvelle fonctionnalité
1. Créer le service dans `services/`
2. Implémenter la logique métier
3. Créer le composant Angular
4. Ajouter la route dans `app.routes.ts`

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.
